/* === Species 1-in-2-Million UI & Taxonomy Runtime (Theme, Lightbox, Taxonomy Binder, Group Pill) === */
(() => {
  const THEME_KEY = 'species-theme';
  const root = document.documentElement;
  const byId = (id) => document.getElementById(id);

  const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6a8.5 8.5 0 1 0 10.9 10.9Z"/></svg>';

  // 1. Day / Night Theme Toggle
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = isDark ? '#0b1416' : '#f4f6ef';
    const btn = byId('themeToggle');
    if (btn) {
      btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
      const label = isDark ? '切换白天模式' : '切换黑夜模式';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
  }

  let savedTheme = 'light';
  try {
    savedTheme = localStorage.getItem(THEME_KEY) || 'light';
  } catch {}
  applyTheme(savedTheme);

  const themeBtn = byId('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      window.GameAPI?.sfx?.('tick');
    });
  }

  // 2. Photo Lightbox (with automatic /large -> /medium fallback)
  function largePhotoUrl(url) {
    if (!url) return '';
    return url.replace(/\/medium(\.[a-z0-9]+)(\?.*)?$/i, '/large$1$2');
  }

  function openPhotoLightbox(species) {
    const api = window.GameAPI;
    if (!api || !species) return;
    const rawUrl = species.photo || '';
    const hiUrl = largePhotoUrl(rawUrl);
    const taxLine = [species.phylum, species.cls, species.order, species.family, species.genus].filter(Boolean).join(' › ');
    const safe = api.safe;
    api.openDialog(
      species.name || '物种实拍',
      `<div class="species-lightbox">
        <div class="species-lightbox-stage">
          <img class="species-lightbox-img" id="speciesLightboxImg" src="${safe(hiUrl || rawUrl)}" alt="${safe(species.name)}" referrerpolicy="no-referrer">
        </div>
        <div class="species-lightbox-meta">
          <div class="species-lightbox-title">
            <span class="rarity ${api.RARITIES[species.tier]?.key || 'N'}">${safe(species.iucnShort || api.RARITIES[species.tier]?.key || '')}</span>
            <i>${safe(species.latin || '')}</i>
          </div>
          ${taxLine ? `<p class="species-lightbox-tax">${safe(taxLine)}</p>` : ''}
          <div class="species-lightbox-links">
            ${species.wiki ? `<a class="species-wiki-pill" href="${safe(species.wiki)}" target="_blank" rel="noopener">维基百科词条 ↗</a>` : ''}
            <a class="species-wiki-pill" href="https://www.inaturalist.org/taxa/${encodeURIComponent(species.id)}" target="_blank" rel="noopener">iNaturalist 物种页 ↗</a>
          </div>
        </div>
      </div>`
    );
    const img = byId('speciesLightboxImg');
    if (img && hiUrl && rawUrl && hiUrl !== rawUrl) {
      img.addEventListener('error', () => {
        if (img.dataset.fallbackDone) return;
        img.dataset.fallbackDone = '1';
        img.src = rawUrl;
      });
    }
  }

  // 3. Taxonomy Group Definitions & Binder Browser
  const GROUP_DEFS = [
    { id: 'Aves', name: '鸟纲', sub: '飞羽精灵与候鸟', icon: '🐦', match: (s) => s.cls === '鸟纲' },
    { id: 'Mammalia', name: '哺乳纲', sub: '陆地与海洋兽类', icon: '🦌', match: (s) => s.cls === '哺乳纲' },
    { id: 'Reptilia', name: '爬行纲', sub: '龟鳖蜥蜴与蛇类', icon: '🦎', match: (s) => s.cls === '爬行纲' },
    { id: 'Actinopterygii', name: '辐鳍鱼纲', sub: '淡水与礁岩鱼类', icon: '🐠', match: (s) => s.cls === '辐鳍鱼纲' },
    { id: 'Amphibia', name: '两栖纲', sub: '蛙蟾与蝾螈', icon: '🐸', match: (s) => s.cls === '两栖纲' },
    { id: 'Chondrichthyes', name: '软骨鱼纲', sub: '鲨鱼与鳐蝠鲼', icon: '🦈', match: (s) => s.cls === '软骨鱼纲' },
    { id: 'Insecta', name: '昆虫纲', sub: '甲虫蝶蛾与蜂蚁', icon: '🦋', match: (s) => s.cls === '昆虫纲' },
    { id: 'Mollusca', name: '软体动物', sub: '贝类章鱼与海蛞蝓', icon: '🐚', match: (s) => s.cls === '软体动物' },
    { id: 'OtherInverts', name: '其他无脊椎动物', sub: '甲壳蛛形刺胞棘皮', icon: '🦀', match: (s) => !['鸟纲', '哺乳纲', '爬行纲', '辐鳍鱼纲', '两栖纲', '软骨鱼纲', '昆虫纲', '软体动物'].includes(s.cls) },
  ];

  let taxonomyMode = false;
  let activeGroupId = null;
  let groupOwnedFilter = 'all'; // 'all' | 'owned' | 'missing'

  function getGroupForSpecies(sp) {
    return GROUP_DEFS.find((g) => g.match(sp)) || GROUP_DEFS[GROUP_DEFS.length - 1];
  }

  function ownedSpeciesIdMap() {
    const api = window.GameAPI;
    const map = new Map();
    if (!api) return map;
    for (const key of api.getSave().keys) {
      const id = Number(String(key).split(':')[0]);
      if (!map.has(id)) map.set(id, key);
    }
    return map;
  }

  function setTaxonomyMode(enabled) {
    taxonomyMode = !!enabled;
    const tab = byId('taxonomyTab');
    const allTab = byId('allTab');
    const favTab = byId('favoritesTab');
    const tierFilter = byId('tierFilter');
    const binderList = byId('binderList');
    const binderPager = byId('binderPager');
    const modBar = document.querySelector('.mod-binder-bar');
    const modStats = byId('modBinderStatsPanel');
    const browser = byId('taxonomyBrowser');

    if (tab) tab.setAttribute('aria-pressed', String(taxonomyMode));
    if (taxonomyMode) {
      if (allTab) allTab.setAttribute('aria-pressed', 'false');
      if (favTab) favTab.setAttribute('aria-pressed', 'false');
      if (tierFilter) tierFilter.hidden = true;
      if (binderList) binderList.hidden = true;
      if (binderPager) binderPager.hidden = true;
      if (modBar) modBar.hidden = true;
      if (modStats) modStats.hidden = true;
      if (browser) browser.hidden = false;
    } else {
      activeGroupId = null;
      if (tierFilter) tierFilter.hidden = false;
      if (binderList) binderList.hidden = false;
      if (modBar) modBar.hidden = false;
      if (browser) browser.hidden = true;
      if (tab) tab.setAttribute('aria-pressed', 'false');
    }
  }

  function renderTaxonomyBrowser() {
    const browser = byId('taxonomyBrowser');
    const api = window.GameAPI;
    const list = window.__SPECIES_DATA__ || [];
    if (!browser || !api || !list.length) return;

    const safe = api.safe;
    const ownedMap = ownedSpeciesIdMap();

    if (!activeGroupId) {
      const cards = GROUP_DEFS.map((g) => {
        const members = list.filter((s) => g.match(s));
        const got = members.filter((s) => ownedMap.has(s.id)).length;
        const total = members.length;
        const pct = total ? Math.round((got / total) * 100) : 0;
        return `<button type="button" class="tax-group-card" data-tax-group="${g.id}">
          <div class="tax-group-top">
            <span class="tax-group-icon" aria-hidden="true">${g.icon}</span>
            <div class="tax-group-titles">
              <strong>${safe(g.name)}</strong>
              <small>${safe(g.sub)}</small>
            </div>
            <span class="tax-group-count"><b>${got}</b> / ${total}</span>
          </div>
          <div class="tax-group-bar"><i style="width:${pct}%"></i></div>
          <div class="tax-group-foot"><span>收集进度 ${pct}%</span><span>查看图鉴 ›</span></div>
        </button>`;
      }).join('');

      browser.innerHTML = `<div class="tax-group-grid">${cards}</div>`;
      return;
    }

    const group = GROUP_DEFS.find((g) => g.id === activeGroupId) || GROUP_DEFS[0];
    const allMembers = list.filter((s) => group.match(s)).sort((a, b) => b.tier - a.tier || b.obs - a.obs);
    const ownedCount = allMembers.filter((s) => ownedMap.has(s.id)).length;
    const pct = allMembers.length ? Math.round((ownedCount / allMembers.length) * 100) : 0;

    const filtered = allMembers.filter((s) => {
      const has = ownedMap.has(s.id);
      if (groupOwnedFilter === 'owned') return has;
      if (groupOwnedFilter === 'missing') return !has;
      return true;
    });

    const itemsHtml = filtered.map((sp) => {
      const ownedKey = ownedMap.get(sp.id);
      const rKey = api.RARITIES[sp.tier]?.key || 'N';
      if (ownedKey) {
        const photoHtml = sp.photo
          ? `<img class="species-photo-bg" src="${safe(sp.photo)}" alt="" loading="lazy" referrerpolicy="no-referrer" aria-hidden="true" onerror="this.style.display='none'"><img class="species-photo-thumb" src="${safe(sp.photo)}" alt="${safe(sp.name)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'">`
          : '';
        return `<button type="button" class="tax-species-card owned rarity-frame ${rKey}" data-tax-open="${safe(ownedKey)}">
          <div class="tax-species-thumb">${photoHtml}<span class="rarity ${rKey}">${rKey}</span></div>
          <div class="tax-species-meta"><strong>${safe(sp.name)}</strong><small><i>${safe(sp.latin)}</i></small></div>
        </button>`;
      }
      return `<div class="tax-species-card missing rarity-frame ${rKey}" aria-label="未收录物种">
        <div class="tax-species-thumb"><span class="tax-mystery">?</span><span class="rarity ${rKey}">${rKey}</span></div>
        <div class="tax-species-meta"><strong>未收录物种</strong><small>${safe(sp.iucnShort || rKey)}</small></div>
      </div>`;
    }).join('');

    browser.innerHTML = `
      <div class="tax-detail-head">
        <button type="button" class="tax-back-btn" data-tax-back>‹ 全部类群</button>
        <div class="tax-detail-summary">
          <strong>${group.icon} ${safe(group.name)}</strong>
          <span>已收集 ${ownedCount} / ${allMembers.length} (${pct}%)</span>
        </div>
        <div class="tax-filter-pills" role="group" aria-label="类群筛选">
          <button type="button" data-tax-filter="all" aria-pressed="${groupOwnedFilter === 'all'}">全部</button>
          <button type="button" data-tax-filter="owned" aria-pressed="${groupOwnedFilter === 'owned'}">已集 ${ownedCount}</button>
          <button type="button" data-tax-filter="missing" aria-pressed="${groupOwnedFilter === 'missing'}">未集 ${allMembers.length - ownedCount}</button>
        </div>
      </div>
      <div class="tax-species-grid">${itemsHtml || '<p class="empty">当前筛选下暂无物种</p>'}</div>
    `;
  }

  // Expose hooks used by game.js adapter
  window.__SpeciesUI__ = {
    openPhotoLightbox,
    isTaxonomyMode: () => taxonomyMode,
    renderTaxonomy: () => {
      if (!taxonomyMode) return false;
      renderTaxonomyBrowser();
      return true;
    },
    exitTaxonomyMode: () => setTaxonomyMode(false),
    updateGroupPill: (species) => {
      const pill = byId('speciesGroupPill');
      if (!pill || !species) {
        if (pill) pill.hidden = true;
        return;
      }
      const list = window.__SPECIES_DATA__ || [];
      const group = getGroupForSpecies(species);
      const ownedMap = ownedSpeciesIdMap();
      const members = list.filter((s) => group.match(s));
      const got = members.filter((s) => ownedMap.has(s.id)).length;
      pill.dataset.groupId = group.id;
      pill.innerHTML = `<span class="sgp-icon" aria-hidden="true">${group.icon}</span><span>${group.name} · 已集 <b>${got}</b> / ${members.length} 种</span><span class="sgp-arrow" aria-hidden="true">›</span>`;
      pill.hidden = false;
    },
  };

  // Wire up DOM events once ready
  const taxTab = byId('taxonomyTab');
  if (taxTab) {
    taxTab.addEventListener('click', () => {
      setTaxonomyMode(true);
      activeGroupId = null;
      renderTaxonomyBrowser();
      window.GameAPI?.binderSound?.('tick');
    });
  }

  for (const id of ['allTab', 'favoritesTab']) {
    byId(id)?.addEventListener('click', () => {
      if (taxonomyMode) setTaxonomyMode(false);
    }, true);
  }

  byId('tierFilter')?.addEventListener('click', () => {
    if (taxonomyMode) setTaxonomyMode(false);
  }, true);

  byId('taxonomyBrowser')?.addEventListener('click', (e) => {
    const api = window.GameAPI;
    const gBtn = e.target.closest('[data-tax-group]');
    if (gBtn) {
      activeGroupId = gBtn.dataset.taxGroup;
      groupOwnedFilter = 'all';
      renderTaxonomyBrowser();
      api?.binderSound?.('tick');
      return;
    }
    if (e.target.closest('[data-tax-back]')) {
      activeGroupId = null;
      renderTaxonomyBrowser();
      api?.binderSound?.('tick');
      return;
    }
    const fBtn = e.target.closest('[data-tax-filter]');
    if (fBtn) {
      groupOwnedFilter = fBtn.dataset.taxFilter;
      renderTaxonomyBrowser();
      api?.binderSound?.('tick');
      return;
    }
    const openBtn = e.target.closest('[data-tax-open]');
    if (openBtn && api) {
      const key = openBtn.dataset.taxOpen;
      const p = api.loadCollectedPerson(key);
      if (p) {
        const mainEl = document.querySelector('#frame > main');
        api.renderPerson(p, 'binder', false, {
          originKey: key,
          getOrder: null,
          scrollTop: mainEl ? mainEl.scrollTop : 0,
        });
        api.binderSound?.('flip');
      }
    }
  });

  byId('speciesGroupPill')?.addEventListener('click', (e) => {
    const gid = e.currentTarget.dataset.groupId;
    const api = window.GameAPI;
    if (!gid || !api) return;
    api.showBinder();
    setTaxonomyMode(true);
    activeGroupId = gid;
    groupOwnedFilter = 'all';
    renderTaxonomyBrowser();
    api.binderSound?.('nav');
  });
})();
