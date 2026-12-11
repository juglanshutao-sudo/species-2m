import argparse
import hashlib
import json
import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src_100b"
SCRIPTS = ROOT / "scripts"
DATA_JSON = ROOT / "data" / "species_route2_all.json"
DIST = ROOT / "dist"


def read_src(name: str) -> str:
    return (SRC / name).read_text(encoding="utf-8")


def read_script_asset(name: str) -> str:
    return (SCRIPTS / name).read_text(encoding="utf-8")


def replace_between(text: str, start_marker: str, end_marker: str, replacement: str, label: str) -> str:
    s_idx = text.find(start_marker)
    assert s_idx != -1, f"{label}: start_marker not found: {start_marker!r}"
    e_idx = text.find(end_marker, s_idx)
    assert e_idx != -1, f"{label}: end_marker not found: {end_marker!r}"
    return text[:s_idx] + replacement + text[e_idx:]


def patch_game_js(game_js: str, species_expr: str) -> str:
    # 1. Core metadata & store keys + guard stubbed historical data
    game_js = game_js.replace(
        "function curatedTalents(talents) {\n  return talents.map(",
        "function curatedTalents(talents) {\n  if (!Array.isArray(talents)) return [];\n  return talents.map("
    )
    game_js = replace_between(
        game_js,
        "const HISTORICAL_ROWS=HISTORICAL_ROWS_ALL.filter(row=>row[7]!==null);",
        "const historicalById=new Map(HISTORICAL_ROWS.map(row=>[row[0],row]));",
        "const HISTORICAL_ROWS=[];\nconst HISTORICAL_OCCUPATION_CODES=[];\nconst HISTORICAL_FAME_ORDER=[];\n",
        "HISTORICAL_ROWS_EMPTY"
    )
    game_js = game_js.replace("const STORE='human-archive-pixel-2';", "const STORE='species-archive-2m-route2-1256';")
    game_js = game_js.replace("const LANG_KEY='archive-lang';", "const LANG_KEY='species-archive-lang';")
    game_js = game_js.replace("function detectLang(){", "function detectLang(){return 'zh';")
    game_js = game_js.replace("heading.firstElementChild.textContent=tr('1000亿');", "heading.firstElementChild.textContent=tr('两百万');")
    game_js = game_js.replace(
        "byId('gameTagline').textContent=tr('从地球历史上的所有人类中抽一个！');",
        "byId('gameTagline').textContent=tr('全动物界客观科普图鉴 · IUCN 红色名录与 iNaturalist 真实数据');"
    )
    game_js = game_js.replace("document.title=tr('1000亿分之一');", "document.title=tr('两百万分之一');")

    # 2. 6 universal animal greatest-common-denominator radar axes
    game_js = game_js.replace(
        "const ATTRIBUTES=['体质','智力','幸福','名气','相貌','运气']",
        "const ATTRIBUTES=['濒危','分布','稀缺','独特','代表','科普']"
    )

    # 3. Exact IUCN Red List mapping for RARITIES
    old_rarities = """const RARITIES = [
  {key:'N', threshold:TOTAL, label:'常见', rank:'常见分布', short:'普通'},
  {key:'R', threshold:1_000_000_000, label:'稀有', rank:'前100分之一', short:'前百分之一'},
  {key:'SR', threshold:10_000_000, label:'超稀有', rank:'前10000分之一', short:'前万分之一'},
  {key:'SSR', threshold:100_000, label:'极稀有', rank:'前1000000分之一', short:'前百万分之一'},
  {key:'UR', threshold:1_000, label:'至臻', rank:'前100000000分之一', short:'前亿分之一'},
];"""
    new_rarities = """const RARITIES = [
  {key:'N', threshold:TOTAL, label:'无危 LC', rank:'IUCN 无危 (LC)', short:'无危 LC'},
  {key:'R', threshold:1_000_000_000, label:'近危 NT', rank:'IUCN 近危 (NT)', short:'近危 NT'},
  {key:'SR', threshold:10_000_000, label:'易危 VU', rank:'IUCN 易危 (VU)', short:'易危 VU'},
  {key:'SSR', threshold:100_000, label:'濒危 EN', rank:'IUCN 濒危 (EN)', short:'濒危 EN'},
  {key:'UR', threshold:1_000, label:'极危 CR', rank:'IUCN 极危 (CR)', short:'极危 CR'},
];"""
    assert old_rarities in game_js, "old_rarities not found"
    game_js = game_js.replace(old_rarities, new_rarities)

    # 4. Disable Q-version human pixel art completely
    old_portrait_fn = """function portrait(canvas,p){
  const key=`${p.id}:${p.age}`;let scene=portraitCache.get(key);
  if(!scene){scene=pxBuild(p);cachePut(portraitCache,key,scene,mobileRender?48:120);}
  pxPaint(canvas,scene,performance.now()/1000);
  trackPortrait(canvas,scene);
  return scene;
}
function trackPortrait(canvas,scene){
  if(motion.matches||pxLive.has(canvas))return;
  pxLive.set(canvas,{scene,visible:true,gone:0});pxSeen?.observe(canvas);
  if(!pxTimer)pxTimer=setInterval(pxTick,110);
}"""
    new_portrait_fn = """function portrait(canvas,p){
  if(canvas){
    const ctx=canvas.getContext('2d');
    if(ctx){
      const w=canvas.width||84,h=canvas.height||44;
      const g=ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,'#17202b');g.addColorStop(1,'#1e2f2b');
      ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    }
  }
  return null;
}
function trackPortrait(canvas,scene){return;}"""
    assert old_portrait_fn in game_js, "old_portrait_fn not found"
    game_js = game_js.replace(old_portrait_fn, new_portrait_fn)

    old_share_px = "const art=document.createElement('canvas');pxPaint(art,pxBuild(person),0);"
    if old_share_px in game_js:
        game_js = game_js.replace(
            old_share_px,
            "const art=document.createElement('canvas');art.width=84;art.height=44;portrait(art,person);"
        )

    # 4b. Fix rankPanel copy (remove leftover '全人类排名' and misleading IUCN tier label)
    old_rank_panel = """function rankPanel(tier,value,place){
  const rarity=RARITIES[tier];
  const head=tier?`<div class="rank-head">${badge(tier)}<span>全人类排名${rarity.rank}</span></div>`:'';
  return `<div class="rank-panel ${rarity.key}">${head}<strong>${value}</strong><small>${place}</small></div>`;
}"""
    new_rank_panel = """function rankPanel(tier,value,place){
  const rarity=RARITIES[tier];
  const tierNames=['基础','较高','突出','极高','顶尖'];
  const head=tier?`<div class="rank-head">${badge(tier)}<span>生态指标 · ${tierNames[tier]||rarity.key}</span></div>`:'';
  return `<div class="rank-panel ${rarity.key}">${head}<strong>${value}</strong><small>${place}</small></div>`;
}"""
    assert old_rank_panel in game_js, "old_rank_panel not found"
    game_js = game_js.replace(old_rank_panel, new_rank_panel)

    # 4c. Replace human head silhouette in paintFamousEmblem with an ecological Earth + Leaf crest
    old_famous_bust = """  ctx.beginPath();
  ctx.moveTo(-16,18);ctx.quadraticCurveTo(-14,12,-6,9);ctx.lineTo(-5,3);
  ctx.bezierCurveTo(-12,0,-13,-12,-7,-17);ctx.bezierCurveTo(-2,-22,7,-19,9,-13);
  ctx.lineTo(10,-7);ctx.lineTo(14,-3);ctx.lineTo(11,-1);ctx.lineTo(10,3);
  ctx.quadraticCurveTo(9,5,5,4);ctx.lineTo(5,10);ctx.quadraticCurveTo(14,12,17,18);
  ctx.closePath();ctx.fill();
  ctx.fillStyle=ink;ctx.beginPath();ctx.arc(7,-8,1,0,TAU);ctx.fill();"""
    new_famous_crest = """  // Ecological Earth + Leaf conservation crest
  ctx.beginPath();
  ctx.moveTo(0,-16);
  ctx.bezierCurveTo(12,-12,16,0,10,11);
  ctx.bezierCurveTo(5,17,-5,17,-10,11);
  ctx.bezierCurveTo(-16,0,-12,-12,0,-16);
  ctx.closePath();ctx.fill();
  ctx.strokeStyle=ink;ctx.lineWidth=1.5;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(0,15);ctx.quadraticCurveTo(-1,1,0,-11);
  ctx.moveTo(0,3);ctx.quadraticCurveTo(5,-1,7,-4);
  ctx.moveTo(0,-2);ctx.quadraticCurveTo(-5,-5,-6,-8);ctx.stroke();"""
    assert old_famous_bust in game_js, "old_famous_bust not found"
    game_js = game_js.replace(old_famous_bust, new_famous_crest)

    # 5. Dual-layer blurred-backdrop animal photo + Lightbox zoom button + clean scientific card slots
    old_portrait = '<div class="portrait"><canvas width="672" height="352" aria-hidden="true"></canvas><div class="portrait-meta">${serial(p)}</div></div>'
    new_portrait = (
        '<div class="portrait"><canvas width="672" height="352" aria-hidden="true"></canvas>'
        '${p.photo?`<img class="species-photo-bg" src="${safe(p.photo)}" alt="" aria-hidden="true" loading="eager" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">'
        '<img class="species-photo" src="${safe(p.photo)}" alt="${safe(nameOf(p))}" loading="eager" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">'
        '<button type="button" class="photo-zoom-btn" data-photo-zoom aria-label="查看大图" title="查看大图">↗</button>`:""}'
        '<div class="portrait-meta">${serial(p)}</div></div>'
    )
    assert old_portrait in game_js, "old_portrait not found"
    game_js = game_js.replace(old_portrait, new_portrait)

    old_origin = '<p class="origin">${birthLabel(p)}出生 · ${origin}<br>${calendar(p.year)} · ${p.female?\'女\':\'男\'}${role}</p>'
    new_origin = '<p class="origin">${p.latin?`${safe([p.cls,p.order,p.family].filter(Boolean).join(" · "))}<br><i>${safe(p.latin)}</i>`:`${birthLabel(p)} · ${origin}`}</p>'
    assert old_origin in game_js, "old_origin not found"
    game_js = game_js.replace(old_origin, new_origin)

    old_life = '<dl class="life"><div><dt>抽到时</dt><dd>${formatAge(p.age)}</dd></div><div><dt>还能活</dt><dd>${lifeKnown?ageApprox+formatRemaining(p.remaining):\'—\'}</dd></div><div class="life-span ${lifeTier?\'rare-life \'+lifeRarity:\'\'}"><dt><button type="button" class="life-rank-trigger" data-life-rank aria-label="一生寿命，查看寿命排名">一生寿命${badge(lifeTier)}</button></dt><dd>${lifeKnown?ageApprox+formatAge(p.life):\'未详\'}</dd></div></dl>'
    new_life = '<dl class="life"><div><dt>IUCN 保护级</dt><dd>${safe(p.iucnShort||"—")}</dd></div><div><dt>地理分布</dt><dd>${p.places?p.places+" 区划":"—"}</dd></div><div class="life-span ${p.tier?\'rare-life \'+grade:\'\'}"><dt>野生观测</dt><dd>${p.obs?number(p.obs)+" 次":"—"}</dd></div></dl>'
    assert old_life in game_js, "old_life not found"
    game_js = game_js.replace(old_life, new_life)

    old_lifeline = """${lifeKnown?`<div class="life-line ${lifeTier?lifeRarity:''}" role="progressbar" aria-label="已度过的寿命" aria-valuenow="${Math.round(100*p.age/p.life)}"><i style="width:${(100*p.age/p.life).toFixed(2)}%"></i></div>`: ''}"""
    new_lifeline = """${p.attributes?.[0]?`<div class="life-line ${p.tier?grade:''}" role="progressbar" aria-label="IUCN 受威胁指数" aria-valuenow="${p.attributes[0].score}"><i style="width:${p.attributes[0].score}%"></i></div>`:''}"""
    assert old_lifeline in game_js, "old_lifeline not found"
    game_js = game_js.replace(old_lifeline, new_lifeline)

    old_wish = "${p.wish?`<p class=\"wish\"><b>此时的愿望</b>「${safe(p.wish)}」</p>`:''}"
    new_wish = '${p.wish?`<p class="wish species-wish-btn" data-species-bio role="button" tabindex="0" title="点击查看完整科普档案"><b>科普档案 · 点击查看全文</b><span class="wish-clip">「${safe(p.wishShort||p.wish)}」</span></p>`:""}'
    assert old_wish in game_js, "old_wish not found"
    game_js = game_js.replace(old_wish, new_wish)

    game_js = game_js.replace('<div class="tags-heading"><strong>天赋</strong></div>', '<div class="tags-heading"><strong>分类与保护</strong></div>')
    game_js = game_js.replace(
        '超越了 ${exceededPercent(rank)}% 的人类，查看排名',
        '点击查看客观原始数据与换算公式'
    )
    game_js = game_js.replace(
        'const person=loadPerson(key);',
        'const person=loadPerson(key);'
    )

    # Update group pill unconditionally whenever renderPerson runs (pack draw, binder, or taxonomy)
    anchor_rp = "viewed=p;resultSource=source;binderReturn=browse;"
    assert anchor_rp in game_js, "renderPerson viewed anchor not found"
    game_js = game_js.replace(anchor_rp, anchor_rp + "window.__SpeciesUI__?.updateGroupPill?.(p);", 1)

    # 6. Real taxonomic/conservation tags
    old_tag_markup = 'const tagMarkup=tag=>{const rarity=RARITIES[tag.tier].key;return `<button class="ability-tag ${rarity}" data-ability="${tag.i}"><b>${rarity}</b><span>${ABILITIES[tag.i].name}</span></button>`;};'
    new_tag_markup = 'const tagMarkup=tag=>{const rarity=RARITIES[tag.tier].key;const lbl=tag.label||ABILITIES[tag.i]?.name||"";return `<button class="ability-tag ${rarity}" data-ability="${tag.i}"><b>${safe(tag.badge||rarity)}</b><span>${safe(lbl)}</span></button>`;};'
    assert old_tag_markup in game_js, "old_tag_markup not found"
    game_js = game_js.replace(old_tag_markup, new_tag_markup)

    # 7. Objective scientific dialogs & photo Lightbox click handler
    old_details = """function rules(){
  openDialog('开包说明','<p>每包一张。点击卡包，或向右拖动封口即可撕开。撕到一半松手会回弹。</p><p>相同编号代表同一人，年龄可不同。</p>');
}
function attributeDetails(index){
  const item=viewed?.attributes[index];
  if(!item)return;
  const rarity=RARITIES[item.tier];
  const percentile=exceededPercent(item.rank);
  openDialog(item.name,rankPanel(item.tier,`${item.score} 分`,`第 ${number(item.rank)} 名 / ${number(TOTAL)} 人`)+`<p>超越了 ${percentile}% 的人类。</p>`);
}
function abilityDetails(i,back=null){
  const tag=viewed?.tags.find(item=>item.i===i);
  if(!tag)return;
  const ability=ABILITIES[i],rarity=RARITIES[tag.tier];
  openDialog(ability.name,rankPanel(tag.tier,`第 ${number(tag.rank)} 名`,`${number(TOTAL)} 人`)+`${tag.early?`<p><b>生得太早</b>　${ability.name}要到 ${ability.since} 年前后才出现。</p>`:''}<p>${ability.description}</p>${ability.examples?`<p><b>可体现于</b>　${ability.examples}</p>`:''}`,back);
}"""
    new_details = """function rules(){
  openDialog('科普规则与数据说明','<p>本图鉴收录 1,256 种覆盖脊椎动物与无脊椎动物的真实物种，稀有度严格对应 <b>IUCN 红色名录全球官方等级</b>：N＝无危 (LC)、R＝近危 (NT)、SR＝易危 (VU)、SSR＝濒危 (EN)、UR＝极危 (CR)。未评估 (NE) 物种绝不混入无危。</p><p>六维雷达图（濒危、分布、稀缺、独特、代表、科普）采用全动物界 100% 可核查的最大公约数客观指标，点击任意雷达维度即可查看原始数据与换算公式；具备 AnAge 实测体重/寿命记录的物种会在「科普档案」弹窗中如实标注。</p>');
}
function attributeDetails(index){
  const item=viewed?.attributes[index];
  if(!item)return;
  const raw=viewed?.statRaw?.[index]||'暂无记录';
  const formulas=[
    '映射自 IUCN 红色名录全球官方受威胁等级（LC 15 → CR 94）。',
    '按 iNaturalist 记录的全球地理分布区划数（listed_taxa_count）对数换算。',
    '按 iNaturalist 全球野生观测次数的对数反比换算，野生记录越少越稀缺。',
    '按真实分类树中所属属的物种数（或占同属观测比例）换算，单型属/珍稀属得分更高。',
    '按该物种观测记录占所属科全球总观测数的真实比例换算。',
    '按维基百科全球多语言词条版本总数对数换算，反映国际科普与学术关注度。'
  ];
  openDialog(`${item.name}（客观指标）`,rankPanel(item.tier,`${item.score} / 100`,'真实数据换算')+`<p><b>原始数据：</b>${safe(raw)}</p><p><b>换算依据：</b>${formulas[index]||''}</p><p style="opacity:.72;font-size:.9em">数据源：IUCN Red List / iNaturalist API / Wikipedia API</p>`);
}
function abilityDetails(i,back=null){
  const tag=viewed?.tags.find(item=>item.i===i);
  if(!tag)return;
  openDialog(tag.label||'物种标签',`<p><b>${safe(tag.badge||'分类/保护')}</b> · ${safe(tag.label||'')}</p><p>${safe(tag.desc||'')}</p><p style="opacity:.72;font-size:.9em">数据源：iNaturalist 分类树 & IUCN 红色名录</p>`,back);
}"""
    assert old_details in game_js, "old_details not found"
    game_js = game_js.replace(old_details, new_details)
    game_js = game_js.replace("openDialog('天赋',`<div class=\"tag-row all-tags", "openDialog('分类与保护',`<div class=\"tag-row all-tags")

    # Bio & Lightbox click handlers inside card click delegation
    bio_and_zoom_click = """if(target.closest('[data-photo-zoom]')&&viewed){window.__SpeciesUI__?.openPhotoLightbox?.(viewed);return;}
  if(target.closest('[data-more-tags]')){allTags();return;}
  if(target.closest('[data-species-bio]')&&viewed){
    const bioExtra=(viewed.massText||viewed.lifeText)?`<p><b>AnAge 实测：</b>成年体重 ${safe(viewed.massText||'—')} · 最长寿命 ${safe(viewed.lifeText||'—')}</p>`:'';
    openDialog(`${viewed.name} · 科普档案`,`<p><b>学名：</b><i>${safe(viewed.latin||'')}</i></p><p><b>分类阶元：</b>${safe([viewed.phylum,viewed.cls,viewed.order,viewed.family,viewed.genus].filter(Boolean).join(' › '))}</p><p><b>保护级别：</b>${safe(viewed.iucnLabel||'')} · <b>地理分布：</b>${viewed.places||0} 区划 · <b>野生观测：</b>${number(viewed.obs||0)} 次</p>${bioExtra}<p>${safe(viewed.wish||'')}</p><div class="species-wiki-row">${viewed.wiki?`<a class="species-wiki" href="${safe(viewed.wiki)}" target="_blank" rel="noopener">查看维基百科词条 ↗</a>`:""}<a class="species-wiki" href="https://www.inaturalist.org/taxa/${encodeURIComponent(viewed.id)}" target="_blank" rel="noopener">iNaturalist 物种页 ↗</a></div>`);
    return;
  }"""
    assert "if(target.closest('[data-more-tags]')){allTags();return;}" in game_js, "more-tags click not found"
    game_js = game_js.replace("if(target.closest('[data-more-tags]')){allTags();return;}", bio_and_zoom_click)

    # 8. Odds & copy cleanup
    game_js = game_js.replace(
        "<p class=\"odds-sub\">${boosted?'基础包 · SR+ 加成中':'升级后提升'}</p>",
        "<p class=\"odds-sub\">${boosted?'地球生态包 · 易危(VU)+ 加成中':'升级后提升稀缺物种概率（保底对照 IUCN 等级）'}</p>"
    )

    # 9. Binder thumb, metadata, and taxonomy tab interception
    old_binder_thumb = '<span class="thumb"><canvas width="84" height="44" aria-hidden="true"></canvas></span>'
    new_binder_thumb = (
        '<span class="thumb"><canvas width="84" height="44" aria-hidden="true"></canvas>'
        '${p.photo?`<img class="species-photo-bg" src="${safe(p.photo)}" alt="" aria-hidden="true" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">'
        '<img class="species-photo-thumb" src="${safe(p.photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">`:""}</span>'
    )
    assert old_binder_thumb in game_js, "old_binder_thumb not found"
    game_js = game_js.replace(old_binder_thumb, new_binder_thumb)

    old_binder_meta_block = """      meta={key,id:p.id,age:p.age,tier:p.tier,score:p.score,birth:p.birth,life:p.life??-1,
        profile:p.profile,historical:p.historical,isHistorical:historicalById.has(p.id),place:p.place,
        originalName:p.name,attrs:p.attributes.map(a=>a.score),tags:p.tags.map(({i,tier})=>({i,tier})),
        searchText:[p.place,p.nation,p.era,p.role,p.id].join(' ')};"""
    new_binder_meta_block = """      meta={key,id:p.id,age:p.age,tier:p.tier,score:p.score,birth:p.birth,life:p.life??-1,
        photo:p.photo||'',latin:p.latin||'',cls:p.cls||p.place||'',phylum:p.phylum||'',
        order:p.order||'',family:p.family||'',genus:p.genus||'',iucn:p.iucn||'',iucnShort:p.iucnShort||'',
        obs:p.obs||0,places:p.places||0,
        profile:p.profile,historical:p.historical,isHistorical:p.tier>=2,place:p.cls||p.place,
        originalName:p.name,attrs:p.attributes.map(a=>a.score),tags:p.tags.map(({i,tier})=>({i,tier})),
        searchText:[p.cls,p.phylum,p.order,p.family,p.genus,p.latin,p.iucn,p.iucnShort,p.id].filter(Boolean).join(' ')};"""
    assert old_binder_meta_block in game_js, "old_binder_meta_block not found"
    game_js = game_js.replace(old_binder_meta_block, new_binder_meta_block)

    idx_small = game_js.find('<small>${safe(p.place)} · ')
    assert idx_small != -1, "binder small not found"
    end_small = game_js.find('</small>', idx_small)
    game_js = game_js[:idx_small] + '<small>${safe(p.cls||p.place)} · ${safe(p.iucnShort||"")}</small>' + game_js[end_small+8:]

    old_render_binder = "function renderBinder(){"
    new_render_binder = "function renderBinder(){if(window.__SpeciesUI__?.isTaxonomyMode?.()){updateBinderCount();window.__SpeciesUI__.renderTaxonomy();return;}document.getElementById('taxonomyTab')?.setAttribute('aria-pressed','false');"
    assert old_render_binder in game_js, "old_render_binder not found"
    game_js = game_js.replace(old_render_binder, new_render_binder)

    old_tab_clicks = "byId('allTab').addEventListener('click',()=>{binderFilter=false;binderPage=0;renderBinder();binderSound('tick');});\nbyId('favoritesTab').addEventListener('click',()=>{binderFilter=true;binderPage=0;renderBinder();binderSound('tick');});"
    new_tab_clicks = "byId('allTab').addEventListener('click',()=>{window.__SpeciesUI__?.exitTaxonomyMode?.();binderFilter=false;binderPage=0;renderBinder();binderSound('tick');});\nbyId('favoritesTab').addEventListener('click',()=>{window.__SpeciesUI__?.exitTaxonomyMode?.();binderFilter=true;binderPage=0;renderBinder();binderSound('tick');});"
    assert old_tab_clicks in game_js, "old_tab_clicks not found"
    game_js = game_js.replace(old_tab_clicks, new_tab_clicks)

    # 10. Replace TROPHY_TRACKS with 100% biological diversity achievements
    species_trophies = """const TROPHY_ERAS=[-1000,500,1500,1900];
const tn=key=>save.trophy.n[key]??0;
const TW=0,TB=1,TP=2,TO=3,TX=4;
const attrTrack=(id,i,name,steps)=>({id,name,goal:n=>`收录 ${n} 种${ATTRIBUTES[i].name}指数达到 R 的物种`,steps,value:s=>s.attr[i]});
const TROPHY_TRACKS=[
  {id:'open',name:'野外考察',goal:n=>`开启 ${n} 包`,steps:[[50,TW],[300,TB],[1000,TP],[2500,TO],[3600,TX]],value:s=>save.draws},
  {id:'cards',name:'博物收藏',goal:n=>`收集 ${n} 种不同动物`,steps:[[30,TW],[120,TB],[350,TP],[750,TO],[1200,TX]],value:s=>s.uniqueSpecies},
  {id:'level',name:'研究等级',goal:n=>`升到 ${n} 级`,steps:[[10,TW],[30,TB],[80,TP],[110,TO],[160,TX]],value:s=>settlementTime===undefined?levelShown.lv:save.level.lv},
  {id:'r',name:'近危观察',goal:n=>`收集 ${n} 张近危 (NT) 卡`,steps:[[5,TW],[30,TB],[100,TP],[250,TO],[500,TX]],value:s=>s.tiers[1]},
  {id:'sr',name:'易危关注',goal:n=>`收集 ${n} 张易危 (VU) 卡`,steps:[[1,TW],[15,TB],[60,TP],[150,TO],[300,TX]],value:s=>s.tiers[2]},
  {id:'ssr',name:'濒危拯救',goal:n=>`收集 ${n} 张濒危 (EN) 卡`,steps:[[1,TB],[5,TP],[15,TO],[40,TX]],value:s=>s.tiers[3]},
  {id:'ur',name:'极危诺亚',goal:n=>`收集 ${n} 张极危 (CR) 卡`,steps:[[1,TP],[5,TO],[15,TX]],value:s=>s.tiers[4]},
  {id:'rainbow',name:'全保护级',goal:n=>`集齐 ${n} 个 IUCN 保护等级`,steps:[[5,TP]],value:s=>s.tiers.filter(Boolean).length},
  {id:'phyla',name:'门类巡礼',goal:n=>`收集 ${n} 个动物门类`,steps:[[2,TW],[3,TB],[4,TP],[5,TX]],value:s=>s.phyla},
  {id:'classes',name:'纲级博物',goal:n=>`收集 ${n} 个动物纲级类群`,steps:[[3,TW],[6,TB],[9,TP],[12,TX]],value:s=>s.classes},
  {id:'orders',name:'目级图谱',goal:n=>`收集 ${n} 个生物目`,steps:[[10,TW],[25,TB],[50,TP],[80,TX]],value:s=>s.orders},
  {id:'families',name:'科级归档',goal:n=>`收集 ${n} 个生物科`,steps:[[20,TW],[60,TB],[120,TP],[200,TX]],value:s=>s.families},
  {id:'birds',name:'飞羽观鸟',goal:n=>`收录 ${n} 种鸟纲物种`,steps:[[10,TW],[40,TB],[100,TP],[220,TX]],value:s=>s.birds},
  {id:'mammals',name:'兽类足迹',goal:n=>`收录 ${n} 种哺乳纲物种`,steps:[[10,TW],[35,TB],[90,TP],[180,TX]],value:s=>s.mammals},
  {id:'marine',name:'蔚蓝深海',goal:n=>`收录 ${n} 种海洋水生物种`,steps:[[10,TW],[35,TB],[90,TP],[180,TX]],value:s=>s.marine},
  {id:'herps',name:'林野两爬',goal:n=>`收录 ${n} 种两栖与爬行物种`,steps:[[10,TW],[35,TB],[90,TP],[180,TX]],value:s=>s.herps},
  {id:'inverts',name:'微光无脊',goal:n=>`收录 ${n} 种节肢与无脊椎物种`,steps:[[5,TW],[15,TB],[35,TP],[70,TX]],value:s=>s.inverts},
  {id:'threatened',name:'红皮书守望',goal:n=>`收录 ${n} 种受威胁物种 (VU/EN/CR)`,steps:[[10,TW],[40,TB],[100,TP],[200,TX]],value:s=>s.threatened},
  {id:'anage',name:'生命史实测',goal:n=>`收录 ${n} 种含 AnAge 实测体重/寿命的物种`,steps:[[10,TW],[50,TB],[150,TP],[350,TX]],value:s=>s.anage},
  {id:'scarceObs',name:'秘境寻踪',goal:n=>`收录 ${n} 种全球野生观测不足 1,000 次的稀缺物种`,steps:[[5,TW],[20,TB],[60,TP],[120,TX]],value:s=>s.scarceObs},
  {id:'peak',name:'极致生态',goal:n=>`拥有 ${n} 张单项生态指标达到 SSR 的卡`,steps:[[1,TB],[10,TP],[40,TO],[80,TX]],value:s=>s.peak},
  {id:'hex',name:'六边形物种',goal:n=>`拥有 ${n} 张六项指标均不低于 60 的卡`,steps:[[1,TB],[10,TP],[40,TO],[80,TX]],value:s=>s.hex},
  attrTrack('body',0,'濒危守望',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  attrTrack('mind',1,'广布追踪',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  attrTrack('joy',2,'稀缺搜寻',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  attrTrack('fame',3,'演化独特',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  attrTrack('looks',4,'科级代表',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  attrTrack('luck',5,'科普星标',[[10,TW],[50,TB],[150,TP],[350,TO],[600,TX]]),
  {id:'kinds',name:'卡包巡礼',goal:n=>`开启 ${n} 种不同生态卡包`,steps:[[3,TW],[7,TB],[12,TP],[16,TX]],value:s=>save.trophy.kinds.length},
  {id:'ten',name:'十连探索',goal:n=>`开启 ${n} 个 10 张的卡包`,steps:[[1,TB],[5,TP],[20,TO],[30,TX]],value:s=>tn('ten')},
  {id:'gold',name:'旗舰保护',goal:n=>`开启 ${n} 个金质卡包`,steps:[[1,TW],[5,TB],[15,TP],[30,TO],[36,TX]],value:s=>tn('gold')},
  {id:'blue',name:'珍稀探索',goal:n=>`开启 ${n} 个蓝/紫稀有卡包`,steps:[[3,TW],[15,TB],[50,TP],[120,TO],[150,TX]],value:s=>tn('blue')},
  {id:'twin',name:'双喜临门',goal:n=>`${n} 次在一包里开出 2 张以上 VU+`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>tn('twin')},
  {id:'hot',name:'生态高光',goal:n=>`连续 ${n} 包都开出 NT 以上`,steps:[[3,TW],[5,TB],[7,TP],[9,TO],[10,TX]],value:s=>tn('hotMax')},
  {id:'dry',name:'常见日常',goal:n=>`连续 ${n} 包只开出无危 LC`,steps:[[8,TB],[12,TP],[15,TO],[16,TX]],value:s=>tn('dryMax')},
  {id:'night',name:'夜观考察',goal:n=>`在凌晨 0–5 点开启 ${n} 包`,steps:[[1,TB],[20,TP],[60,TO],[90,TX]],value:s=>tn('night')},
  {id:'dawn',name:'晨光观鸟',goal:n=>`在清晨 5–8 点开启 ${n} 包`,steps:[[1,TB],[20,TP],[60,TO],[90,TX]],value:s=>tn('dawn')},
  {id:'streak',name:'坚持记录',goal:n=>`连续 ${n} 天开包`,steps:[[2,TW],[4,TB],[7,TP],[14,TO],[20,TX]],value:s=>tn('streak')},
  {id:'market',name:'生态补给',goal:n=>`在市场领取 ${n} 包`,steps:[[10,TW],[40,TB],[100,TP],[250,TO],[300,TX]],value:s=>tn('market')},
  {id:'fav',name:'心仪物种',goal:n=>`收藏 ${n} 张卡`,steps:[[5,TW],[20,TB],[50,TP],[100,TO],[120,TX]],value:s=>save.favorites.length},
  {id:'shares',name:'科普传播',goal:n=>`分享 ${n} 次物种卡片`,steps:[[1,TW],[5,TB],[20,TP],[50,TO],[60,TX]],value:s=>tn('shares')},
  {id:'gifts',name:'博物馈赠',goal:n=>`领取 ${n} 份物种礼物`,steps:[[1,TB],[5,TP],[15,TO],[24,TX]],value:s=>tn('gifts')},
  {id:'total',name:'奖杯总计',goal:n=>`获得 ${n} 个奖杯`,steps:[[15,TW],[40,TB],[75,TP],[115,TO],[150,TX]],value:s=>s.total},
];
"""
    game_js = replace_between(
        game_js,
        "const TROPHY_ERAS=[-1000,500,1500,1900];",
        "const stepGoal=(track,k)=>track.steps[k][0],stepGrade=(track,k)=>k<0?-1:track.steps[k][1];",
        species_trophies,
        "TROPHY_TRACKS"
    )

    species_trophy_stats = """function resetTrophyAgg(){
  trophyAgg={count:0,firstKey:null,lastKey:null,tiers:[0,0,0,0,0],attr:[0,0,0,0,0,0],peak:0,hex:0,
    speciesIds:new Set(),phyla:new Set(),classes:new Set(),orders:new Set(),families:new Set(),
    birds:new Set(),mammals:new Set(),marine:new Set(),herps:new Set(),inverts:new Set(),
    threatened:new Set(),anage:new Set(),scarceObs:new Set(),attrIds:[new Set(),new Set(),new Set(),new Set(),new Set(),new Set()]};
}
const MARINE_CLS_SET=new Set(['辐鳍鱼纲','软骨鱼纲','软体动物','甲壳动物','珊瑚海葵','棘皮动物','海参纲','肢口纲']);
const HERP_CLS_SET=new Set(['两栖纲','爬行纲']);
const INVERT_CLS_SET=new Set(['昆虫纲','蛛形纲','软体动物','甲壳动物','珊瑚海葵','棘皮动物','海参纲','肢口纲']);
function trophyCardMeta(key){
  let m=trophyMemo.get(key);
  if(!m){
    try{
      const p=loadPerson(key);
      m={id:p.id,tier:p.tier,cls:p.cls||'',phylum:p.phylum||'',order:p.order||'',family:p.family||'',
        obs:p.obs||0,hasAnage:!!(p.massText||p.lifeText),
        attr:p.attributes.map(a=>a.tier),low:Math.min(...p.attributes.map(a=>a.score))};
    }catch{
      m={id:0,tier:0,cls:'',phylum:'',order:'',family:'',obs:0,hasAnage:false,attr:[0,0,0,0,0,0],low:0};
    }
    trophyMemo.set(key,m);
  }
  return m;
}
function trophyStats(){
  const keys=save.keys;
  if(!trophyAgg||keys.length<trophyAgg.count||(trophyAgg.count>0&&(keys[0]!==trophyAgg.firstKey||keys[trophyAgg.count-1]!==trophyAgg.lastKey))){
    resetTrophyAgg();
  }
  const a=trophyAgg;
  for(let idx=a.count;idx<keys.length;idx++){
    const m=trophyCardMeta(keys[idx]);
    a.tiers[m.tier]++;
    if(m.id)a.speciesIds.add(m.id);
    if(m.phylum)a.phyla.add(m.phylum);
    if(m.cls)a.classes.add(m.cls);
    if(m.order)a.orders.add(m.order);
    if(m.family)a.families.add(m.family);
    if(m.cls==='鸟纲'&&m.id)a.birds.add(m.id);
    if(m.cls==='哺乳纲'&&m.id)a.mammals.add(m.id);
    if(MARINE_CLS_SET.has(m.cls)&&m.id)a.marine.add(m.id);
    if(HERP_CLS_SET.has(m.cls)&&m.id)a.herps.add(m.id);
    if(INVERT_CLS_SET.has(m.cls)&&m.id)a.inverts.add(m.id);
    if(m.tier>=2&&m.id)a.threatened.add(m.id);
    if(m.hasAnage&&m.id)a.anage.add(m.id);
    if(m.obs>0&&m.obs<1000&&m.id)a.scarceObs.add(m.id);
    m.attr.forEach((t,i)=>{if(t>=1&&m.id)a.attrIds[i].add(m.id);});
    if(m.attr.some(t=>t>=3))a.peak++;
    if(m.low>=60)a.hex++;
  }
  a.count=keys.length;
  a.firstKey=keys.length?keys[0]:null;
  a.lastKey=keys.length?keys[keys.length-1]:null;
  return {
    tiers:a.tiers.slice(),
    attr:a.attrIds.map(s=>s.size),
    uniqueSpecies:a.speciesIds.size,
    phyla:a.phyla.size,
    classes:a.classes.size,
    orders:a.orders.size,
    families:a.families.size,
    birds:a.birds.size,
    mammals:a.mammals.size,
    marine:a.marine.size,
    herps:a.herps.size,
    inverts:a.inverts.size,
    threatened:a.threatened.size,
    anage:a.anage.size,
    scarceObs:a.scarceObs.size,
    peak:a.peak,
    hex:a.hex,
    total:0,
  };
}
"""
    game_js = replace_between(
        game_js,
        "function resetTrophyAgg(){",
        "function trophyStates(){",
        species_trophy_stats,
        "trophyStats"
    )

    species_trophy_groups = """const TROPHY_GROUPS=[
  {id:'growth',title:'考察里程碑',tracks:['level','total','cards']},
  {id:'rarity',title:'IUCN 保护等级',tracks:['r','sr','ssr','ur','rainbow']},
  {id:'species',title:'生物多样性',tracks:['phyla','classes','orders','families','birds','mammals','marine','herps','inverts','threatened','anage','scarceObs']},
  {id:'traits',title:'六维生态指标',tracks:['peak','hex','body','mind','joy','fame','looks','luck']},
  {id:'packs',title:'开包与市场',tracks:['open','kinds','ten','gold','blue','twin','hot','dry','night','dawn','streak','market']},
  {id:'archive',title:'收藏与传播',tracks:['fav','shares','gifts']},
  {id:'legacy',title:'旧版记录',tracks:[]},
];
addTranslations({en:{'考察里程碑':'Milestones','IUCN 保护等级':'IUCN Red List','生物多样性':'Biodiversity',
  '六维生态指标':'Ecological metrics','开包与市场':'Packs & market','收藏与传播':'Archive & sharing','旧版记录':'Legacy trophies'}});
"""
    game_js = replace_between(
        game_js,
        "const TROPHY_GROUPS=[",
        "function trophyProgress(states,label){",
        species_trophy_groups,
        "TROPHY_GROUPS"
    )

    # 11. Inject species_adapter & ecological PACK_KINDS cleanup right before game:ready
    species_adapter = f"""
/* === Species 1-in-2-Million (Route 2: 1,256 All-Animal-Kingdom Universal GCD) === */
;(() => {{
  const SPECIES_LIST = {species_expr};
  const SPECIES_BY_ID = new Map(SPECIES_LIST.map(s => [s.id, s]));
  const SPECIES_BY_TIER = [[], [], [], [], []];
  for (const s of SPECIES_LIST) SPECIES_BY_TIER[Math.min(4, Math.max(0, s.tier))].push(s);

  const MARINE_CLASSES = new Set(['辐鳍鱼纲', '软骨鱼纲', '软体动物', '甲壳动物', '珊瑚海葵', '棘皮动物', '海参纲', '肢口纲']);
  const ARTHROPOD_CLASSES = new Set(['昆虫纲', '蛛形纲', '甲壳动物', '肢口纲']);
  const HERP_CLASSES = new Set(['两栖纲', '爬行纲']);
  const MOLLUSK_REEF_CLASSES = new Set(['软体动物', '珊瑚海葵', '棘皮动物', '海参纲']);
  const FISH_CLASSES = new Set(['辐鳍鱼纲', '软骨鱼纲']);

  // Strip human/country/era shelves and redefine all active packs as 100% ecological packs
  for (const k of Object.keys(PACK_KINDS)) {{
    delete PACK_KINDS[k].shelf;
  }}

  const ECO_PACK_SPECS = {{
    base:       {{ name: '地球生态包', weights: BASE_CARD_WEIGHTS, lon: null, sky: 'base' }},
    africa:     {{ name: '哺乳动物包', weights: BASE_CARD_WEIGHTS, lon: 20,   sky: 'africa',   shelf: 'normal', filterFn: s => s.cls === '哺乳纲' }},
    asia:       {{ name: '飞羽鸟类包', weights: BASE_CARD_WEIGHTS, lon: 95,   sky: 'asia',     shelf: 'normal', filterFn: s => s.cls === '鸟纲' }},
    europe:     {{ name: '海洋水生包', weights: BASE_CARD_WEIGHTS, lon: 15,   sky: 'europe',   shelf: 'normal', filterFn: s => MARINE_CLASSES.has(s.cls) }},
    americas:   {{ name: '虫蛛节肢包', weights: BASE_CARD_WEIGHTS, lon: -75,  sky: 'americas', shelf: 'normal', filterFn: s => ARTHROPOD_CLASSES.has(s.cls) }},
    oceania:    {{ name: '两栖爬行包', weights: BASE_CARD_WEIGHTS, lon: 145,  sky: 'oceania',  shelf: 'normal', filterFn: s => HERP_CLASSES.has(s.cls) }},
    cn:         {{ name: '软体珊瑚包', weights: BASE_CARD_WEIGHTS, lon: 120,  sky: 'oceania',  shelf: 'normal', filterFn: s => MOLLUSK_REEF_CLASSES.has(s.cls) }},
    jp:         {{ name: '鱼类世界包', weights: BASE_CARD_WEIGHTS, lon: 140,  sky: 'europe',   shelf: 'normal', filterFn: s => FISH_CLASSES.has(s.cls) }},
    ancient:    {{ name: '演化独特包', weights: BASE_CARD_WEIGHTS, lon: null, sky: 'africa',   shelf: 'normal', filterFn: s => s.stats[3] >= 68 }},
    modern:     {{ name: '热门科普包', weights: BASE_CARD_WEIGHTS, lon: null, sky: 'asia',     shelf: 'normal', filterFn: s => s.stats[5] >= 68 }},

    rare:       {{ name: '受威胁物种包', weights: [0, 500, 100, 10, 1], lon: null, sky: 'rare', shelf: 'blue' }},
    cnRare:     {{ name: '珍稀哺乳包',   weights: [0, 500, 100, 10, 1], lon: 20,   sky: 'rare', shelf: 'blue', filterFn: s => s.cls === '哺乳纲' }},
    jpRare:     {{ name: '珍稀鸟类包',   weights: [0, 500, 100, 10, 1], lon: 95,   sky: 'rare', shelf: 'blue', filterFn: s => s.cls === '鸟纲' }},
    usRare:     {{ name: '珍稀海洋包',   weights: [0, 500, 100, 10, 1], lon: 15,   sky: 'rare', shelf: 'blue', filterFn: s => MARINE_CLASSES.has(s.cls) }},
    auRare:     {{ name: '珍稀两爬包',   weights: [0, 500, 100, 10, 1], lon: 145,  sky: 'rare', shelf: 'blue', filterFn: s => HERP_CLASSES.has(s.cls) }},

    superRare:  {{ name: '易危保护包', weights: [0, 0, 100, 10, 1],   lon: null, sky: 'rare', shelf: 'purple' }},
    mega:       {{ name: '生态精选包', weights: [0, 500, 100, 10, 1], lon: null, sky: 'rare', shelf: 'purple' }},

    gold:       {{ name: '濒危旗舰包',   weights: [0, 0, 0, 1, 0], lon: null, sky: 'gold', shelf: 'gold' }},
    goldFamous: {{ name: '极危红皮书包', weights: [0, 0, 0, 7, 3], lon: null, sky: 'gold', shelf: 'gold', famous: {{ regularTiers: [3], urChance: 0.30 }} }},
  }};

  for (const [k, spec] of Object.entries(ECO_PACK_SPECS)) {{
    const prev = PACK_KINDS[k] || {{}};
    PACK_KINDS[k] = {{ ...prev, ...spec, groups: null }};
    if (!spec.famous) delete PACK_KINDS[k].famous;
  }}

  // Clean any cached human pack labels/textures and re-render current shelf & tray
  packThumbs.clear();
  miniCache.clear();
  packLabels.clear();
  try {{ paintPackTextures(); }} catch {{}}

  function statTier(val) {{
    if (val >= 90) return 4;
    if (val >= 75) return 3;
    if (val >= 58) return 2;
    if (val >= 35) return 1;
    return 0;
  }}

  function buildSpeciesCard(sp, age = 0) {{
    if (sp.photo && typeof Image !== 'undefined') {{
      const _pre = new Image();
      _pre.referrerPolicy = 'no-referrer';
      _pre.src = sp.photo;
    }}
    const attributes = ATTRIBUTES.map((a, idx) => {{
      const val = sp.stats[idx];
      const t = statTier(val);
      const rank = rankForScore(val);
      return {{ ...a, score: val, rank, scoreRank: rank, tier: t }};
    }});

    const tags = [];
    tags.push({{
      i: 0, tier: sp.tier, badge: sp.iucn, label: sp.iucnShort,
      desc: `国际自然保护联盟（IUCN）红色名录全球评估等级：${{sp.iucnLabel}}。`,
      rank: 1
    }});
    if (sp.order) tags.push({{
      i: 1, tier: 0, badge: '目', label: sp.order,
      desc: `${{sp.name}}（${{sp.latin}}）在生物分类学上隶属于 ${{sp.phylum || '动物界'}} › ${{sp.cls}} › ${{sp.order}}。`,
      rank: 1
    }});
    if (sp.family) tags.push({{
      i: 2, tier: 1, badge: '科', label: sp.family,
      desc: `隶属于 ${{sp.family}}，其野生观测记录占该科全球观测总数的 ${{sp.famShareText || ''}}。`,
      rank: 1
    }});
    if (sp.genus) tags.push({{
      i: 3, tier: sp.stats[3] >= 75 ? 2 : 0, badge: '属', label: sp.genus,
      desc: `隶属于 ${{sp.genus}}（${{sp.uniqRaw || ''}}）。`,
      rank: 1
    }});
    tags.push({{
      i: 4, tier: sp.stats[5] >= 75 ? 2 : 0, badge: '维基', label: `${{sp.wikiLangs || 1}}语`,
      desc: `该物种在维基百科拥有 ${{sp.wikiLangs || 1}} 种语言版本的独立词条。`,
      rank: 1
    }});

    const weighted = Math.round(
      sp.stats[0] * 0.42 + sp.stats[1] * 0.12 + sp.stats[2] * 0.14 +
      sp.stats[3] * 0.14 + sp.stats[4] * 0.08 + sp.stats[5] * 0.10
    );
    const tierFloors = [40, 100, 120, 140, 160];
    const score = tierFloors[sp.tier] + Math.round((weighted / 100) * 19);

    const factualFallback = `隶属 ${{[sp.phylum, sp.cls, sp.order, sp.family, sp.genus].filter(Boolean).join(' · ')}}，IUCN 红色名录全球评估为 ${{sp.iucnLabel}}，iNaturalist 全球累计记录 ${{sp.obs.toLocaleString('zh-CN')}} 次野生观测。`;
    const wish = sp.summary || factualFallback;
    const wishShort = wish.length > 26 ? wish.slice(0, 25).replace(/[，。；、\\s]+$/, '') + '…' : wish;

    return {{
      id: sp.id,
      name: sp.name,
      latin: sp.latin,
      cls: sp.cls,
      phylum: sp.phylum,
      order: sp.order,
      family: sp.family,
      genus: sp.genus,
      obs: sp.obs,
      places: sp.places,
      iucn: sp.iucn,
      iucnShort: sp.iucnShort,
      iucnLabel: sp.iucnLabel,
      wiki: sp.wiki,
      photo: sp.photo,
      massText: sp.massText || '',
      lifeText: sp.lifeText || '',
      statRaw: sp.statRaw,
      place: sp.cls,
      nation: sp.cls,
      era: sp.iucnShort,
      role: sp.latin,
      female: false,
      year: 2026,
      birth: 2026 * 12,
      age: 0,
      life: 1200,
      remaining: 600,
      profile: 0,
      maxAge: 0,
      historical: sp.tier >= 2 ? {{}} : null,
      attributes,
      tags,
      x: TIER_X[sp.tier] ? TIER_X[sp.tier] * 0.5 : 1e8,
      score,
      tier: sp.tier,
      wish,
      wishShort,
      wishKind: 'species',
      wishId: sp.id,
      art: 'modern'
    }};
  }}

  identityOf = function(id) {{
    const sp = SPECIES_BY_ID.get(id);
    if (sp) return {{ ...sp, maxAge: 0, life: 1200, profile: 0 }};
    return SPECIES_LIST[Math.abs(id || 0) % SPECIES_LIST.length];
  }};

  loadPerson = function(key) {{
    const [idStr] = String(key).split(':');
    const id = Number(idStr);
    const sp = SPECIES_BY_ID.get(id) || SPECIES_LIST[Math.abs(id || 0) % SPECIES_LIST.length];
    return buildSpeciesCard(sp, 0);
  }};

  drawPerson = function(id) {{
    const sp = (id && SPECIES_BY_ID.get(id)) || SPECIES_LIST[Math.floor(Math.random() * SPECIES_LIST.length)];
    return buildSpeciesCard(sp, 0);
  }};

  drawFromPack = function(key, state = save.drama, lv = save.level.lv, batchNames) {{
    const kindKey = String(key).split(':')[0];
    const kind = packKind(key);
    const boosted = save.buffs.streakUntil > gameNow();
    const baseWeights = pityWeights(kind.weights || BASE_CARD_WEIGHTS);
    const pityAdjusted = urPityWeights(baseWeights, lv);
    const weights = boostRarityWeights(pityAdjusted, boosted);

    let tier = 0;
    if (!save.draws && !save.keys.length) {{
      tier = 0;
    }} else if (kindKey === 'famous' || kindKey === 'goldFamous') {{
      tier = Math.random() < 0.30 ? 4 : 3;
    }} else {{
      const totalW = weights.reduce((a, b) => a + b, 0);
      let r = Math.random() * totalW;
      for (let t = 0; t < weights.length; t++) {{
        if ((r -= weights[t]) <= 0) {{ tier = t; break; }}
      }}
    }}

    const fn = kind.filterFn;
    let pool = SPECIES_BY_TIER[tier].filter(s => !fn || fn(s));
    if (!pool.length && fn) {{
      pool = SPECIES_LIST.filter(s => fn(s));
    }}
    if (!pool.length) {{
      pool = SPECIES_BY_TIER[tier].length ? SPECIES_BY_TIER[tier] : SPECIES_LIST;
    }}
    const sp = pool[Math.floor(Math.random() * pool.length)];
    return {{
      person: buildSpeciesCard(sp, 0),
      queue: state?.queue ? state.queue.slice() : []
    }};
  }};

  // Reset caches populated during top-level game.js init before species overrides
  binderMetadata.clear();
  binderRows.clear();
  binderIndexedKeys = null;
  binderIndexedLength = 0;
  trophyMemo.clear();
  resetTrophyAgg();
  pending = savedPending();
  syncBinderMetadata();

  // Sanitize any existing market offers left over from pre-refactor saves
  if (save?.market?.offers?.length) {{
    const invalid = save.market.offers.some(k => !PACK_KINDS[String(k).split(':')[0]]?.shelf);
    if (invalid) {{
      restock(save.market);
      storeSave();
    }}
  }}
}})();
"""
    anchor = "window.GameAPI = {"
    assert anchor in game_js, "GameAPI anchor not found"
    game_js = game_js.replace(anchor, species_adapter + "\n" + anchor)

    return game_js


def patch_mods_js(mods_js: str) -> str:
    mods_js = mods_js.replace("alert(", "void(")

    # 1. Replace sort labels, attribute names, and threatened terminology
    for old, new in [
        ("'出生早到晚'", "'观测少到多'"),
        ("'出生晚到早'", "'观测多到少'"),
        ("'寿命从长到短'", "'分布区划多到少'"),
        ("'体质从高到低'", "'濒危度从高到低'"),
        ("'智力从高到低'", "'分布度从高到低'"),
        ("'幸福从高到低'", "'稀缺度从高到低'"),
        ("'名气从高到低'", "'独特性从高到低'"),
        ("'相貌从高到低'", "'代表度从高到低'"),
        ("'运气从高到低'", "'科普度从高到低'"),
        ("'历史名人'", "'受威胁物种'"),
        ("'仅历史名人'", "'仅受威胁物种'"),
        ("'历史名人收集'", "'受威胁物种收集'"),
        ("'体质王'", "'濒危王'"),
        ("'智力王'", "'分布王'"),
        ("'幸运王'", "'科普王'"),
        ("'长寿王'", "'广布王'"),
        ("搜索姓名、地区、职业、朝代或编号", "搜索中文名、拉丁学名、纲目科或 IUCN 等级"),
        ("data-i18n=\"出生早到晚\">出生早到晚", "data-i18n=\"观测少到多\">观测少到多"),
        ("data-i18n=\"出生晚到早\">出生晚到早", "data-i18n=\"观测多到少\">观测多到少"),
        ("data-i18n=\"寿命最长\">寿命最长", "data-i18n=\"分布最广\">分布最广"),
        ("data-i18n=\"体质\">体质", "data-i18n=\"濒危\">濒危"),
        ("data-i18n=\"智力\">智力", "data-i18n=\"分布\">分布"),
        ("data-i18n=\"幸福\">幸福", "data-i18n=\"稀缺\">稀缺"),
        ("data-i18n=\"名气\">名气", "data-i18n=\"独特\">独特"),
        ("data-i18n=\"相貌\">相貌", "data-i18n=\"代表\">代表"),
        ("data-i18n=\"运气\">运气", "data-i18n=\"科普\">科普"),
        ("<span>历史名人</span>", "<span>受威胁物种</span>"),
        ("'天赋筛选'", "'分类标签筛选'"),
        ("'搜索天赋'", "'搜索标签'"),
        ("'已选天赋'", "'已选标签'"),
        ("'无匹配天赋'", "'无匹配标签'"),
        (">天赋筛选<", ">标签筛选<"),
        ("100bcards-collection-", "species-2m-collection-"),
    ]:
        mods_js = mods_js.replace(old, new)

    # 2. Fix sort comparators in renderModBinder()
    old_sort_block = """    if (binderSort === 'scoreDesc') {
      metas.sort((a, b) => b.score - a.score || b.tier - a.tier || b.order - a.order);
    } else if (binderSort === 'birthAsc') {
      metas.sort((a, b) => a.birth - b.birth || b.score - a.score);
    } else if (binderSort === 'birthDesc') {
      metas.sort((a, b) => b.birth - a.birth || b.score - a.score);
    } else if (binderSort === 'lifeDesc') {
      metas.sort((a, b) => b.life - a.life || b.score - a.score || b.order - a.order);"""
    new_sort_block = """    if (binderSort === 'scoreDesc') {
      metas.sort((a, b) => b.score - a.score || b.tier - a.tier || b.order - a.order);
    } else if (binderSort === 'birthAsc') {
      metas.sort((a, b) => (a.obs || 0) - (b.obs || 0) || b.score - a.score);
    } else if (binderSort === 'birthDesc') {
      metas.sort((a, b) => (b.obs || 0) - (a.obs || 0) || b.score - a.score);
    } else if (binderSort === 'lifeDesc') {
      metas.sort((a, b) => (b.places || 0) - (a.places || 0) || b.score - a.score || b.order - a.order);"""
    assert old_sort_block in mods_js, "old_sort_block not found in mods.js"
    mods_js = mods_js.replace(old_sort_block, new_sort_block)

    # 3. Fix binder stats denominator & champion metrics
    old_stats_calc = """    const histTotal = api.historicalById?.size || 2000;
    const histIds = new Set();
    const tierCounts = [0, 0, 0, 0, 0];
    let topScore = null;
    let topLife = null;
    let topInt = null;
    let topCon = null;
    let topLuck = null;

    for (const k of save.keys) {
      const m = getBinderCardMeta(k);
      if (!m) continue;
      if (m.tier >= 0 && m.tier <= 4) tierCounts[m.tier]++;
      if (m.isHistorical) histIds.add(m.id);
      if (!topScore || m.score > topScore.score) topScore = m;
      if (m.life >= 0 && (!topLife || m.life > topLife.life)) topLife = m;
      if (!topInt || m.attrs[1] > topInt.attrs[1]) topInt = m;
      if (!topCon || m.attrs[0] > topCon.attrs[0]) topCon = m;
      if (!topLuck || m.attrs[5] > topLuck.attrs[5]) topLuck = m;
    }"""
    new_stats_calc = """    const allSpecies = window.__SPECIES_DATA__ || [];
    const histTotal = allSpecies.filter((s) => s.tier >= 2).length || 308;
    const histIds = new Set();
    const tierCounts = [0, 0, 0, 0, 0];
    let topScore = null;
    let topLife = null;
    let topInt = null;
    let topCon = null;
    let topLuck = null;

    for (const k of save.keys) {
      const m = getBinderCardMeta(k);
      if (!m) continue;
      if (m.tier >= 0 && m.tier <= 4) tierCounts[m.tier]++;
      if (m.isHistorical) histIds.add(m.id);
      if (!topScore || m.score > topScore.score) topScore = m;
      if ((m.places || 0) >= 0 && (!topLife || (m.places || 0) > (topLife.places || 0))) topLife = m;
      if (!topInt || m.attrs[1] > topInt.attrs[1]) topInt = m;
      if (!topCon || m.attrs[0] > topCon.attrs[0]) topCon = m;
      if (!topLuck || m.attrs[5] > topLuck.attrs[5]) topLuck = m;
    }"""
    assert old_stats_calc in mods_js, "old_stats_calc not found in mods.js"
    mods_js = mods_js.replace(old_stats_calc, new_stats_calc)

    old_champ_life = "{ label: api.tr('广布王'), m: topLife, val: topLife ? `${topLife.displayName} · ${fmtYears(topLife.life)}` : '-' },"
    new_champ_life = "{ label: api.tr('广布王'), m: topLife, val: topLife ? `${topLife.displayName} · ${topLife.places || 0} 区划` : '-' },"
    assert old_champ_life in mods_js, "old_champ_life not found in mods.js"
    mods_js = mods_js.replace(old_champ_life, new_champ_life)

    # 4. Dual-layer blurred-backdrop photo in batch result cards
    old_batch_thumb = '<span class="mod-result-thumb"><canvas width="336" height="176" data-mod-batch-canvas="${idx}" aria-hidden="true"></canvas></span>'
    new_batch_thumb = (
        '<span class="mod-result-thumb"><canvas width="336" height="176" data-mod-batch-canvas="${idx}" aria-hidden="true"></canvas>'
        '${p.photo?`<img class="species-photo-bg" src="${api.safe(p.photo)}" alt="" aria-hidden="true" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">'
        '<img class="species-photo-thumb" src="${api.safe(p.photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\\\'none\\\'">`:""}</span>'
    )
    assert old_batch_thumb in mods_js, "old_batch_thumb not found in mods.js"
    mods_js = mods_js.replace(old_batch_thumb, new_batch_thumb)

    old_batch_sub = '<span class="mod-result-sub">${api.safe(p.place)} · ${ageText}</span>'
    new_batch_sub = '<span class="mod-result-sub">${api.safe(p.cls||p.place)} · ${api.safe(p.iucnShort||"")}</span>'
    assert old_batch_sub in mods_js, "old_batch_sub not found in mods.js"
    mods_js = mods_js.replace(old_batch_sub, new_batch_sub)

    # 5. Add data-source credits inside openLocalSaveDialog
    old_save_dialog_title = "'本地存档',\n      `<div class=\"mod-save-panel\">"
    new_save_dialog_title = (
        "'关于 · 数据源与本地存档',\n"
        "      `<div class=\"mod-save-panel\">\n"
        "        <div class=\"mod-sources-note\">\n"
        "          <strong>《两百万分之一 · 全动物科普图鉴》</strong>\n"
        "          <div>严格对应 IUCN 红色名录全球官方等级，收录 1,256 种真实动物物种（零编造、NE 绝不混入 LC）。</div>\n"
        "          <div>公开数据源：IUCN Red List / iNaturalist Open Data / Wikipedia / AnAge Build 15</div>\n"
        "        </div>"
    )
    assert old_save_dialog_title in mods_js, "old_save_dialog_title not found in mods.js"
    mods_js = mods_js.replace(old_save_dialog_title, new_save_dialog_title)

    return mods_js


def patch_index_html(html: str, build_ver: str, single_file: bool, inline_assets: dict | None = None) -> str:
    html = html.replace('<html lang="en" class="tab-layout">', '<html lang="zh-CN" class="tab-layout">')
    html = html.replace('<title>1000亿分之一 · 1 in 100 Billion</title>', '<title>两百万分之一 · 地球全动物科普抽卡</title>')
    html = html.replace('content="1000亿分之一"', 'content="两百万分之一"')
    html = html.replace(
        'Open card packs and discover people from across human history.',
        '纯前端零后端全动物界客观科普抽卡 · IUCN 红色名录与 iNaturalist 真实数据'
    )
    html = html.replace('Draw one of every human who ever lived!', '全动物界客观科普图鉴 · IUCN 红色名录与 iNaturalist 真实数据')
    html = html.replace('<span class="number">1 in&nbsp;</span>100 Billion', '<span class="number">两百万</span>分之一')

    # Inline SVG favicon to prevent 404
    svg_icon = (
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
        "%3Crect width='64' height='64' rx='16' fill='%231d4c3b'/%3E"
        "%3Cpath d='M18 42c6-16 18-24 28-22-2 12-10 24-28 22Z' fill='%238ce3a8'/%3E"
        "%3Cpath d='M18 42c8-6 16-12 24-18' stroke='%23133327' stroke-width='2.5' fill='none'/%3E%3C/svg%3E"
    )
    html = re.sub(r'<link rel="manifest"[^>]*>\s*', '', html)
    html = re.sub(r'<link rel="icon"[^>]*>\s*', f'<link rel="icon" href="{svg_icon}">\n', html, count=1)
    html = re.sub(r'<link rel="apple-touch-icon"[^>]*>\s*', '', html)

    # Topbar theme toggle + prevent theme flash in head
    theme_init = "<script>try{var t=localStorage.getItem('species-theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch{}</script>"
    html = html.replace('  <meta name="bc100-build" content="d728ea8616">', f'  <meta name="bc100-build" content="{build_ver}">\n  {theme_init}')

    html = html.replace(
        '<header class="topbar">\n  <span></span>',
        '<header class="topbar">\n  <button type="button" class="icon-button theme-toggle" id="themeToggle" aria-label="切换白天/黑夜模式" title="切换白天/黑夜模式"></button>'
    )

    # Result view aria-label + group jump pill
    html = html.replace('aria-label="抽到的人生档案"', 'aria-label="抽到的物种科普档案"')
    html = html.replace(
        '<div class="cta-row">',
        '<button type="button" class="species-group-pill" id="speciesGroupPill" hidden></button>\n    <div class="cta-row">'
    )

    # Hide offline-disabled market leaderboard button
    html = html.replace(
        '<button type="button" class="mod-leaderboard-entry" id="marketLeaderboardButton" aria-haspopup="dialog">排行榜</button>',
        '<button type="button" class="mod-leaderboard-entry" id="marketLeaderboardButton" aria-haspopup="dialog" hidden>排行榜</button>'
    )

    # Binder taxonomy tab + container
    html = html.replace(
        '<div class="binder-tabs"><button id="allTab" aria-pressed="true">全部</button><button id="favoritesTab" aria-pressed="false">已收藏</button></div>',
        '<div class="binder-tabs"><button id="allTab" aria-pressed="true">全部</button><button id="favoritesTab" aria-pressed="false">已收藏</button><button id="taxonomyTab" aria-pressed="false">按类群</button></div>'
    )
    html = html.replace(
        '<div id="binderList" class="binder-list"></div>',
        '<div id="taxonomyBrowser" class="taxonomy-browser" hidden></div>\n    <div id="binderList" class="binder-list"></div>'
    )

    if single_file and inline_assets is not None:
        html = html.replace('<link rel="stylesheet" href="./fonts.css?v=woff">', f'<style>{inline_assets["fonts_css"]}</style>')
        html = html.replace('<link rel="stylesheet" href="./styles.css?v=d728ea8616">', f'<style>{inline_assets["styles_css"]}</style>')
        html = html.replace('<link rel="stylesheet" href="./mods.css?v=d728ea8616">', f'<style>{inline_assets["mods_css"]}\n{inline_assets["species_css"]}</style>')
        html = html.replace('<script src="./local-sync.js?v=d728ea8616"></script>', '<script>window.__LOCAL_BOOTSTRAP__=window.__LOCAL_BOOTSTRAP__||{isLocalServer:false};</script>')
        html = html.replace('<script src="./data-historical.js"></script>', f'<script>{inline_assets["stub_js"]}</script>')
        html = html.replace('<script src="./game.js?v=d728ea8616"></script>', f'<script>{inline_assets["game_js"]}</script>')
        html = html.replace('<script src="./mods.js?v=d728ea8616"></script>', f'<script>{inline_assets["mods_js"]}</script>')
        html = html.replace('<script src="./cloud-sync.js?v=d728ea8616"></script>', f'<script>{inline_assets["runtime_js"]}</script>')
    else:
        qs = f"?v={build_ver}"
        html = html.replace('./fonts.css?v=woff', f'./fonts.css{qs}')
        html = html.replace('./styles.css?v=d728ea8616', f'./styles.css{qs}')
        html = html.replace(
            '<link rel="stylesheet" href="./mods.css?v=d728ea8616">',
            f'<link rel="stylesheet" href="./mods.css{qs}">\n<link rel="stylesheet" href="./species.css{qs}">'
        )
        html = html.replace('<script src="./local-sync.js?v=d728ea8616"></script>', '')
        html = html.replace('<script src="./data-historical.js"></script>', '')
        html = html.replace('<script src="./game.js?v=d728ea8616"></script>', '')
        html = html.replace('<script src="./mods.js?v=d728ea8616"></script>', '')
        html = html.replace('<script src="./cloud-sync.js?v=d728ea8616"></script>', f'<script src="./boot.js{qs}"></script>')

    return html


def main():
    parser = argparse.ArgumentParser(description="Build 《两百万分之一》 static site")
    parser.add_argument("--single-file", action="store_true", help="Also build standalone single-file index.single.html")
    args = parser.parse_args()

    species_list = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    species_json = json.dumps(species_list, ensure_ascii=False, separators=(",", ":"))
    build_ver = hashlib.sha1(species_json.encode("utf-8")).hexdigest()[:8]

    index_html = read_src("index.html")
    styles_css = read_src("styles.css")
    mods_css = read_src("mods.css")
    species_css = read_script_asset("species_theme.css")
    boot_js = read_script_asset("boot.js")
    runtime_js = read_script_asset("species_runtime.js")

    clean_fonts_css = (
        "/* Clean system font stack (woff subsets removed to avoid missing font 404s) */\n"
        ":root { --sans: system-ui, -apple-system, 'PingFang SC', 'Microsoft YaHei', 'Noto Sans SC', sans-serif; }\n"
    )
    stub_js = (
        "/* Stub replacing 1MB human historical dataset */\n"
        "globalThis.__GAME_DATA__ = {\n"
        "  HISTORICAL_ROWS_ALL: [],\n"
        "  RETIRED_HISTORICAL_IDS: [],\n"
        "  HISTORICAL_FAME_ORDER_ALL: [],\n"
        "  HISTORICAL_OCCUPATION_NAMES: [],\n"
        "  HISTORICAL_OCCUPATION_CODES_ALL: [],\n"
        "  HISTORICAL_PROFILES: {},\n"
        "  HISTORICAL_EDITORIAL_TALENTS: {},\n"
        "};\n"
    )

    game_js_mod = patch_game_js(read_src("game.js"), "window.__SPECIES_DATA__ || []")
    mods_js_mod = patch_mods_js(read_src("mods.js"))

    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True, exist_ok=True)

    (DIST / "species-data.json").write_text(species_json, encoding="utf-8")
    (DIST / "data-historical-stub.js").write_text(stub_js, encoding="utf-8")
    (DIST / "fonts.css").write_text(clean_fonts_css, encoding="utf-8")
    (DIST / "styles.css").write_text(styles_css, encoding="utf-8")
    (DIST / "mods.css").write_text(mods_css, encoding="utf-8")
    (DIST / "species.css").write_text(species_css, encoding="utf-8")
    (DIST / "boot.js").write_text(boot_js, encoding="utf-8")
    (DIST / "species-runtime.js").write_text(runtime_js, encoding="utf-8")
    (DIST / "game.js").write_text(game_js_mod, encoding="utf-8")
    (DIST / "mods.js").write_text(mods_js_mod, encoding="utf-8")
    (DIST / "index.html").write_text(patch_index_html(index_html, build_ver, single_file=False), encoding="utf-8")
    (DIST / ".nojekyll").write_text("", encoding="utf-8")
    (DIST / "_headers").write_text(
        "/species-data.json\n"
        "  Cache-Control: public, max-age=3600\n"
        "/*.js\n"
        "  Cache-Control: public, max-age=86400\n"
        "/*.css\n"
        "  Cache-Control: public, max-age=86400\n"
        "/*\n"
        "  X-Content-Type-Options: nosniff\n"
        "  Referrer-Policy: no-referrer\n",
        encoding="utf-8"
    )

    if args.single_file:
        game_js_single = patch_game_js(read_src("game.js"), species_json)
        single_html = patch_index_html(
            index_html,
            build_ver,
            single_file=True,
            inline_assets={
                "fonts_css": clean_fonts_css,
                "styles_css": styles_css,
                "mods_css": mods_css,
                "species_css": species_css,
                "stub_js": stub_js,
                "game_js": game_js_single,
                "mods_js": mods_js_mod,
                "runtime_js": runtime_js,
            },
        )
        (ROOT / "index.html").write_text(single_html, encoding="utf-8")
        print("Built single-file:", ROOT / "index.html", (ROOT / "index.html").stat().st_size, "bytes")

    print(f"Built modular site in {DIST} (version {build_ver}):")
    for p in sorted(DIST.iterdir()):
        print(f"  - {p.name:28s} {p.stat().st_size:>9,} bytes")


if __name__ == "__main__":
    main()
