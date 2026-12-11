import csv
import json
import math
import os
import re
import time
import urllib.parse
import urllib.request

import pathlib

UA = "Mozilla/5.0 (compatible; Google-Agent; +https://developers.google.com/crawling/docs/crawlers-fetchers/google-agent)"
ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
ANAGE_PATH = str(DATA_DIR / "anage_data.txt")
OUT_PATH = str(DATA_DIR / "species_route2_all.json")

IUCN_TIER = {"LC": 0, "NT": 1, "VU": 2, "EN": 3, "CR": 4, "EW": 4, "EX": 4}
IUCN_META = {
    "LC": ("无危 LC", "无危 (Least Concern)", 15),
    "NT": ("近危 NT", "近危 (Near Threatened)", 35),
    "VU": ("易危 VU", "易危 (Vulnerable)", 58),
    "EN": ("濒危 EN", "濒危 (Endangered)", 78),
    "CR": ("极危 CR", "极危 (Critically Endangered)", 94),
    "EW": ("野外灭绝 EW", "野外灭绝 (Extinct in the Wild)", 98),
    "EX": ("灭绝 EX", "已灭绝 (Extinct)", 100),
}

# 10 broad animal taxonomic groups (vertebrates + invertebrates)
GROUPS = [
    (40151, "哺乳纲", 220),
    (3,     "鸟纲",   240),
    (26036, "爬行纲", 150),
    (20978, "两栖纲", 120),
    (47178, "辐鳍鱼纲", 140),
    (47273, "软骨鱼纲", 80),   # Sharks & rays
    (47158, "昆虫纲", 220),
    (47119, "蛛形纲", 80),
    (47115, "软体动物", 120),
    (47187, "甲壳动物", 80),   # Crabs, lobsters, shrimps (Malacostraca)
    (47534, "珊瑚海葵", 60),   # Anthozoa
    (47549, "棘皮动物", 50),   # Starfish, sea urchins
]

ICONIC_FALLBACK = {
    "Mammalia": "哺乳纲",
    "Aves": "鸟纲",
    "Reptilia": "爬行纲",
    "Amphibia": "两栖纲",
    "Actinopterygii": "辐鳍鱼纲",
    "Insecta": "昆虫纲",
    "Arachnida": "蛛形纲",
    "Mollusca": "软体动物",
}

def get_json(url, retries=2):
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=20) as r:
                return json.loads(r.read().decode("utf-8"))
        except Exception as e:
            if attempt == retries:
                print("WARN fail:", url[:95], e)
                return None
            time.sleep(1.2 * (attempt + 1))

def strip_html(s):
    if not s:
        return ""
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()

def fval(r, *keys):
    for k in keys:
        v = (r.get(k) or "").strip()
        if v:
            try:
                x = float(v)
                if x > 0:
                    return x
            except:
                pass
    return None

def fmt_mass(g):
    if g >= 1_000_000:
        return f"{g/1_000_000:.2f} 吨"
    if g >= 1000:
        return f"{g/1000:.1f} kg" if g < 100000 else f"{g/1000:.0f} kg"
    return f"{g:.0f} g" if g >= 10 else f"{g:.1f} g"

def extract_global_iucn(taxon):
    statuses = taxon.get("conservation_statuses") or []
    for cs in statuses:
        if cs.get("place") is None:
            auth = (cs.get("authority") or "").upper()
            st = (cs.get("status") or "").upper()
            if "IUCN" in auth and st in IUCN_TIER:
                return st
    for cs in statuses:
        if cs.get("place") is None:
            st = (cs.get("status") or "").upper()
            if st in IUCN_TIER:
                return st
    cs = taxon.get("conservation_status")
    if isinstance(cs, dict) and cs.get("place") is None:
        st = (cs.get("status") or "").upper()
        if st in IUCN_TIER:
            return st
    return None

def load_anage():
    m = {}
    if not os.path.exists(ANAGE_PATH):
        return m
    with open(ANAGE_PATH, encoding="utf-8") as f:
        for r in csv.DictReader(f, delimiter="\t"):
            lat = f"{r['Genus'].strip()} {r['Species'].strip()}"
            mass = fval(r, "Adult weight (g)", "Body mass (g)")
            life = fval(r, "Maximum longevity (yrs)")
            if mass or life:
                m[lat] = (fmt_mass(mass) if mass else "", f"{life:g} 年" if life else "")
    return m

def fetch_wiki_lang_counts(species_list):
    def wiki_title(s):
        w = s.get("wiki") or ""
        if "/wiki/" in w and "en.wikipedia.org" in w:
            return urllib.parse.unquote(w.split("/wiki/", 1)[1]).replace("_", " ")
        return s["latin"]

    titles = [wiki_title(s) for s in species_list]
    counts = {}
    for i in range(0, len(titles), 15):
        batch = titles[i:i+15]
        base_url = (
            "https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1"
            "&prop=langlinks&lllimit=500&titles=" + urllib.parse.quote("|".join(batch))
        )
        cont = ""
        batch_counts = {}
        title_map = {}
        while True:
            d = get_json(base_url + cont)
            if not d:
                break
            q = d.get("query", {})
            for x in q.get("normalized", []):
                title_map[x["to"]] = x["from"]
            for x in q.get("redirects", []):
                title_map[x["to"]] = title_map.get(x["from"], x["from"])
            for p in q.get("pages", {}).values():
                t = p.get("title", "")
                if "missing" not in p:
                    batch_counts.setdefault(t, 1)
                    batch_counts[t] += len(p.get("langlinks") or [])
            if "continue" in d and "llcontinue" in d["continue"]:
                cont = "&llcontinue=" + urllib.parse.quote(d["continue"]["llcontinue"])
            else:
                break
        for t, c in batch_counts.items():
            orig = title_map.get(t, t)
            counts[t] = max(counts.get(t, 0), c)
            counts[orig] = max(counts.get(orig, 0), c)
        time.sleep(0.08)
    return counts, titles

def main():
    anage = load_anage()
    cand_map = {} # tid -> group_label

    # 1. Pull popular Chinese-named species across all 12 animal groups
    for g_tid, g_label, limit in GROUPS:
        pages = math.ceil(limit / 200)
        added = 0
        for pg in range(1, pages + 1):
            per = min(200, limit - (pg - 1) * 200)
            url = (
                f"https://api.inaturalist.org/v1/taxa?taxon_id={g_tid}&rank=species"
                f"&locale=zh-CN&order_by=observations_count&per_page={per}&page={pg}"
            )
            d = get_json(url)
            if not d or not d.get("results"):
                break
            for t in d["results"]:
                tid = t.get("id")
                cname = t.get("preferred_common_name") or ""
                photo = (t.get("default_photo") or {}).get("medium_url") or ""
                if tid and photo and re.search(r"[\u4e00-\u9fff]", cname) and tid not in cand_map:
                    cand_map[tid] = g_label
                    added += 1
            time.sleep(0.22)
        print(f"Group {g_label}: +{added} candidates (total {len(cand_map)})")

    # 2. Also pull globally threatened (CR/EN/VU/NT) across Animalia (taxon_id=1) to enrich high tiers
    for csi, limit in [("CR", 120), ("EN", 140), ("VU", 140), ("NT", 120)]:
        url = (
            f"https://api.inaturalist.org/v1/observations/species_counts?"
            f"taxon_id=1&csi={csi}&locale=zh-CN&per_page={limit}"
        )
        d = get_json(url)
        added = 0
        if d and d.get("results"):
            for row in d["results"]:
                t = row.get("taxon") or {}
                tid = t.get("id")
                cname = t.get("preferred_common_name") or ""
                photo = (t.get("default_photo") or {}).get("medium_url") or ""
                if tid and t.get("rank") == "species" and photo and re.search(r"[\u4e00-\u9fff]", cname) and tid not in cand_map:
                    cand_map[tid] = ICONIC_FALLBACK.get(t.get("iconic_taxon_name") or "", "其他动物")
                    added += 1
        print(f"CSI {csi}: +{added} candidates (total {len(cand_map)})")
        time.sleep(0.3)

    # 3. Batch-fetch full /v1/taxa/{ids} (30/req) to strictly verify Global IUCN + taxonomy + zh-CN summary
    all_tids = list(cand_map.keys())
    verified = []
    seen = set()

    for i in range(0, len(all_tids), 30):
        batch = all_tids[i:i+30]
        url = f"https://api.inaturalist.org/v1/taxa/{','.join(str(x) for x in batch)}?locale=zh-CN"
        d = get_json(url)
        if not d or not d.get("results"):
            continue
        for t in d["results"]:
            tid = t.get("id")
            if not tid or tid in seen or t.get("rank") != "species":
                continue
            cname = t.get("preferred_common_name") or ""
            if not re.search(r"[\u4e00-\u9fff]", cname):
                continue
            photo = (t.get("default_photo") or {}).get("medium_url") or ""
            if not photo:
                continue
            iucn = extract_global_iucn(t)
            if not iucn:
                continue

            ranks = {}
            genus_sp_cnt = None
            genus_obs = None
            family_obs = None
            for a in (t.get("ancestors") or []):
                rk = a.get("rank")
                if rk in ("phylum", "class", "order", "family", "genus"):
                    ranks[rk] = a.get("preferred_common_name") or a.get("name") or ""
                    if rk == "genus":
                        genus_sp_cnt = a.get("complete_species_count")
                        genus_obs = a.get("observations_count") or 0
                    elif rk == "family":
                        family_obs = a.get("observations_count") or 0

            cls_zh = cand_map.get(tid) or ICONIC_FALLBACK.get(t.get("iconic_taxon_name") or "") or ranks.get("class") or "动物"
            if cls_zh == "其他动物" and ranks.get("class"):
                cls_zh = ranks["class"]

            obs = int(t.get("observations_count") or 0)
            places = int(t.get("listed_taxa_count") or len(t.get("listed_taxa") or []) or 1)
            wiki_sum = strip_html(t.get("wikipedia_summary") or "")
            if len(wiki_sum) > 220:
                wiki_sum = wiki_sum[:217].rstrip("，。；、 ") + "…"
            wiki_url = t.get("wikipedia_url") or ""
            lat = t.get("name") or ""

            # 5 of 6 universal animal scores now; 6th (wikiLangs) filled right after
            iucn_score = IUCN_META[iucn][2]
            dist_score = max(10, min(100, round(18 + 38 * math.log10(max(1, places)))))
            scarcity_score = max(8, min(100, round(105 - 15.5 * math.log10(max(1, obs)))))
            if genus_sp_cnt and genus_sp_cnt > 0:
                uniq_score = max(15, min(100, round(100 - 30 * math.log10(genus_sp_cnt))))
                uniq_raw = f"所属{ranks.get('genus') or '该属'}仅含 {genus_sp_cnt} 个物种"
            else:
                g_share = min(1.0, obs / max(obs, genus_obs or obs))
                uniq_score = max(15, min(100, round(25 + 75 * (g_share ** 0.45))))
                uniq_raw = f"占{ranks.get('genus') or '同属'}全球观测 {g_share*100:.1f}%"
            fam_share = min(1.0, obs / max(obs, family_obs or obs))
            fam_score = max(10, min(100, round(15 + 85 * (fam_share ** 0.35))))
            fam_raw = f"占{ranks.get('family') or '同科'}全球观测 {fam_share*100:.2f}%"

            mass_txt, life_txt = anage.get(lat, ("", ""))

            seen.add(tid)
            verified.append({
                "id": tid,
                "name": cname,
                "latin": lat,
                "cls": cls_zh,
                "phylum": ranks.get("phylum", ""),
                "order": ranks.get("order", ""),
                "family": ranks.get("family", ""),
                "genus": ranks.get("genus", ""),
                "iucn": iucn,
                "iucnShort": IUCN_META[iucn][0],
                "iucnLabel": IUCN_META[iucn][1],
                "tier": IUCN_TIER[iucn],
                "obs": obs,
                "places": places,
                "massText": mass_txt,
                "lifeText": life_txt,
                "wiki": wiki_url,
                "summary": wiki_sum,
                "photo": photo,
                "stats": [iucn_score, dist_score, scarcity_score, uniq_score, fam_score, 12],
                "statRaw": [
                    f"IUCN 红色名录全球官方等级：{IUCN_META[iucn][1]}",
                    f"iNaturalist 记录分布：{places} 个地理区划",
                    f"iNaturalist 全球野生观测：{obs:,} 次",
                    uniq_raw,
                    fam_raw,
                    "维基百科覆盖：1 种语言词条",
                ],
                "uniqRaw": uniq_raw,
                "famShareText": f"{fam_share*100:.2f}%",
            })
        time.sleep(0.25)

    print(f"Verified Global-IUCN animals across all phyla: {len(verified)}")

    # 4. Exact Wikipedia multilingual counts
    counts, titles = fetch_wiki_lang_counts(verified)
    for s, t in zip(verified, titles):
        langs = counts.get(t) or counts.get(s["latin"]) or 1
        wiki_score = max(10, min(100, round(12 + 42 * math.log10(max(1, langs)))))
        s["wikiLangs"] = langs
        s["stats"][5] = wiki_score
        s["statRaw"][5] = f"维基百科覆盖：{langs} 种语言词条"

    by_iucn = {}
    by_cls = {}
    for x in verified:
        by_iucn[x["iucn"]] = by_iucn.get(x["iucn"], 0) + 1
        by_cls[x["cls"]] = by_cls.get(x["cls"], 0) + 1

    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(verified, f, ensure_ascii=False, separators=(",", ":"))

    print("By IUCN:", by_iucn)
    print("By Class:", by_cls)
    print("With AnAge optional weight/lifespan:", sum(1 for x in verified if x["massText"] or x["lifeText"]))
    print("Saved:", OUT_PATH, os.path.getsize(OUT_PATH), "bytes")

if __name__ == "__main__":
    main()
