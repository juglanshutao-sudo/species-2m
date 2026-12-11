/**
 * 1000亿分之一 · 本地增强插件（严格遵守 DEVELOPMENT_PLAN.md 兼容红线）
 * - F1: 底部卡包栏滚轮横滚 + 鼠标拖拽 + 左右箭头 + 「全部卡包」网格选择
 * - F2: 「连开多包」按钮（5 / 10 / 全开 / 自定义）+ 按稀有度排序的结果总览弹窗
 * - P2-10: 替换「关于」404 死链为可视化「本地存档管理」面板（备份 / 导入 / 导出图鉴 / 重置）
 * - P2-11: 图鉴搜索（姓名/地区/职业/朝代/编号）与多维排序
 */
(() => {
  const api = window.GameAPI;
  if (!api) return;

  const sync = window.LocalSync || null;
  const byId = (id) => document.getElementById(id);

  for (const id of ['homeLeaderboardButton', 'marketLeaderboardButton']) {
    byId(id)?.addEventListener('click', openLeaderboard);
  }

  function openLeaderboard(event) {
    event.currentTarget.focus({ preventScroll: true });
    const cloud = window.CloudSync;
    if (!cloud?.leaderboard || navigator.onLine === false) {
      api.openDialog('排行榜', '<p>排行榜需要联网，单机或离线模式暂不可用。</p>', null, { navigation: 'root' });
      return;
    }
    api.openDialog('排行榜', `<section class="leaderboard-view" data-board-kind="level">
      <div class="leaderboard-tabs" role="group" aria-label="榜单类型">
        <button type="button" data-board="level" aria-pressed="true">等级榜</button>
        <button type="button" data-board="ur" aria-pressed="false">UR 收录榜</button>
      </div>
      <div class="leaderboard-scroll" role="region" aria-label="排行榜名单" tabindex="0">
        <ol class="leaderboard-podium" aria-label="前三名"></ol>
        <table><thead><tr><th scope="col">名次</th><th scope="col">昵称</th><th scope="col" data-metric>等级</th></tr></thead><tbody></tbody></table>
      </div>
      <p class="leaderboard-notice" data-status role="status"></p>
      <nav class="leaderboard-pages" aria-label="排行榜翻页">
        <button type="button" data-step="-1" aria-label="上一页">‹</button>
        <span data-page></span>
        <button type="button" data-step="1" aria-label="下一页">›</button>
      </nav>
      <div class="leaderboard-self" aria-live="polite"><strong>我的名次</strong><div data-me></div></div>
    </section>`, null, { navigation: 'root' });
    const panel = byId('dialogBody').querySelector('.leaderboard-view');
    const find = (selector) => panel.querySelector(selector);
    const tabs = [...panel.querySelectorAll('[data-board]')];
    const prev = find('[data-step="-1"]');
    const next = find('[data-step="1"]');
    const scroll = find('.leaderboard-scroll');
    const podium = find('.leaderboard-podium');
    const table = find('table');
    const rows = table.tBodies[0];
    const notice = find('[data-status]');
    const personal = find('[data-me]');
    let type = 'level', page = 1, revision = 0;

    function text(tag, value, className) {
      const node = document.createElement(tag);
      node.className = className;
      node.textContent = value;
      return node;
    }

    function nameLabel(nickname) {
      const label = text('span', nickname, 'leaderboard-name');
      label.title = nickname;
      return label;
    }

    function renderEntries(entries, board, loading) {
      podium.replaceChildren();
      rows.replaceChildren();
      return entries.map(({ rank, nickname, value }) => {
        const badge = text('span', rank, 'leaderboard-rank');
        const avatar = text('span', Array.from(nickname)[0]?.toUpperCase() ?? '', 'leaderboard-avatar');
        avatar.setAttribute('aria-hidden', 'true');
        const name = nameLabel(nickname);
        const score = text('strong', board === 'level' ? `Lv. ${value}` : `${value} UR`, 'leaderboard-score');
        const onPodium = rank <= 3;
        const entry = onPodium ? podium.appendChild(document.createElement('li')) : rows.insertRow();
        entry.dataset.rank = rank;
        if (onPodium) {
          badge.setAttribute('aria-label', `第 ${rank} 名`);
          entry.append(badge, avatar, name, score);
        } else {
          entry.insertCell().append(badge);
          entry.insertCell().append(avatar, name);
          entry.insertCell().append(score);
        }
        if (loading) entry.setAttribute('aria-hidden', 'true');
        return { entry, name, rank, nickname };
      });
    }

    async function load(board, targetPage) {
      const request = ++revision;
      const active = () => panel.isConnected && byId('dialog').open && request === revision;
      let myEntry, visibleEntries = [];
      const showPersonalHighlight = () => {
        const match = myEntry && visibleEntries.find(({ rank, nickname }) => rank === myEntry.rank && nickname === myEntry.nickname);
        if (!match) return;
        match.entry.dataset.self = '';
        match.name.after(text('span', '你', 'leaderboard-you'));
      };
      panel.dataset.boardKind = board;
      tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.board === board)));
      find('[data-metric]').textContent = board === 'level' ? '等级' : 'UR 数';
      table.hidden = false;
      scroll.scrollTop = 0;
      scroll.setAttribute('aria-busy', 'true');
      panel.dataset.loading = '';
      renderEntries(Array.from({ length: 10 }, (_, i) => ({ rank: (targetPage - 1) * 10 + i + 1, nickname: '', value: 0 })), board, true);
      notice.textContent = '正在加载…';
      find('[data-page]').textContent = `第 ${targetPage} 页`;
      personal.textContent = '正在加载…';
      prev.disabled = next.disabled = true;
      const mine = cloud.leaderboard(board, 1, true).then(({ status, me }) => {
        if (!active()) return;
        if (me) {
          myEntry = me;
          const line = document.createElement('div');
          line.className = 'leaderboard-self-line';
          line.append(text('span', `第 ${me.rank} 名`, 'leaderboard-self-rank'), nameLabel(me.nickname),
            text('strong', board === 'level' ? `Lv. ${me.value}` : `${me.value} UR`, 'leaderboard-score'));
          personal.replaceChildren(line);
          if (board === 'level' && me.rank > 50) personal.append(text('small', '本榜展示前 50 名', 'leaderboard-outside'));
          showPersonalHighlight();
        } else if (status === 'anonymous') personal.textContent = '登录后可查看自己的名次';
        else if (status === 'email_verification_required') {
          const verify = text('button', '绑定 / 验证邮箱', 'mod-btn');
          verify.type = 'button';
          verify.dataset.cloudAction = 'openEmailSettings';
          personal.replaceChildren(text('p', '绑定并验证邮箱后即可参与排行榜。', 'leaderboard-outside'), verify);
        } else if (status === 'pending_summary') {
          personal.textContent = '旧存档尚未生成榜单统计。你的存档不会丢失，后续会分批补上榜单统计。';
        } else if (status === 'no_save') personal.textContent = '此账号还没有云存档';
        else personal.textContent = '暂无排名';
      }).catch(() => {
        if (active()) personal.textContent = '暂不可用';
      });
      try {
        const data = await cloud.leaderboard(board, targetPage);
        if (!active()) return;
        visibleEntries = renderEntries(data.rows, board, false);
        showPersonalHighlight();
        table.hidden = !rows.rows.length;
        notice.textContent = data.rows.length ? '' : targetPage === 1 ? '榜单还没有成绩' : '本页暂无排名';
        next.disabled = !data.hasMore;
      } catch {
        if (!active()) return;
        renderEntries([], board, false);
        table.hidden = true;
        notice.textContent = '暂时无法加载，点当前榜单重试。';
      } finally {
        if (active()) {
          delete panel.dataset.loading;
          scroll.removeAttribute('aria-busy');
          prev.disabled = targetPage <= 1;
        }
        await mine;
      }
    }
    for (const tab of tabs) tab.addEventListener('click', () => { type = tab.dataset.board; page = 1; load(type, page); });
    prev.addEventListener('click', () => load(type, --page));
    next.addEventListener('click', () => load(type, ++page));
    load(type, page);
  }

  // =========================================================
  // 0. 注册新增文案的多语言翻译（避免命中通用 /^(.+)包$/ 正则）
  // =========================================================
  const enWords = {
    '全部卡包': 'All packs',
    '连开多包': 'Multi-open',
    '连开': 'Multi-open',
    '连开 5 包': 'Open 5',
    '连开 10 包': 'Open 10',
    '全部开启': 'Open all',
    '确认连开': 'Open',
    '自定义包数': 'Custom count',
    '连开结果': 'Batch results',
    '开包结果': 'Pack results',
    '从官方站提取存档': 'Import from 100bcards.com',
    '反向写回官方站': 'Export back to 100bcards.com',
    '新卡': 'NEW',
    '本地存档': 'Local save',
    '下载存档备份': 'Backup save',
    '导入存档文件': 'Import file',
    '导出图鉴 JSON': 'Export JSON',
    '导出图鉴 CSV': 'Export CSV',
    '粘贴官网或本地存档 JSON 后点下方导入': 'Paste save JSON here to import',
    '导入粘贴内容': 'Import JSON',
    '重开新档': 'Reset save',
    '再次点击确认重开': 'Click again to reset',
    '打开存档文件夹': 'Open save folder',
    '绑定本地自动同步文件': 'Bind local file',
    '搜索姓名、地区、职业、朝代或编号': 'Search name, place, role, era or ID',
    '图鉴排序': 'Sort binder',
    '常用排序': 'Standard',
    '单项极值（从高到低）': 'Top Stats',
    '最新获得': 'Newest',
    '综合评分': 'Top score',
    '出生早到晚': 'Oldest era',
    '出生晚到早': 'Latest era',
    '寿命最长': 'Longest life',
    '寿命从长到短': 'Longest life',
    '体质': 'Constitution',
    '智力': 'Intellect',
    '幸福': 'Happiness',
    '名气': 'Fame',
    '相貌': 'Appearance',
    '运气': 'Luck',
    '体质从高到低': 'Constitution',
    '智力从高到低': 'Intellect',
    '幸福从高到低': 'Happiness',
    '名气从高到低': 'Fame',
    '相貌从高到低': 'Appearance',
    '运气从高到低': 'Luck',
    '默认顺序': 'Default order',
    '评分从高到低': 'Score: high to low',
    '历史名人': 'Historical',
    '统计': 'Stats',
    '仅历史名人': 'Historical only',
    '历史名人收集': 'Historical Figures',
    '稀有度分布': 'Rarity Breakdown',
    '卡库之最': 'Collection Champions',
    '评分王': 'Top Score',
    '长寿王': 'Longest Life',
    '智力王': 'Top Intellect',
    '体质王': 'Top Constitution',
    '幸运王': 'Top Luck',
    '无匹配卡片': 'No matching cards',
    '关闭': 'Close',
    '跳过': 'Skip',
    '返回结果': 'Back to results',
    '上一张': 'Prev',
    '下一张': 'Next',
    '一键全领': 'Claim all',
    '秒开': 'Open all',
    '宝箱收获': 'Chest rewards',
    '点卡片查看详情或分享': 'Tap a card for details or share',
  };
  const extraLocales = {
    en: enWords,
    ja: {
      ...enWords,
      '全部卡包': 'すべてのパック',
      '连开多包': '一括開封',
      '连开 5 包': '5パック開封',
      '连开 10 包': '10パック開封',
      '全部开启': 'すべて開封',
      '确认连开': '開封する',
      '连开结果': '一括開封の結果',
      '新卡': 'NEW',
      '本地存档': 'ローカル保存',
      '下载存档备份': 'バックアップ保存',
      '导入存档文件': 'ファイル読込',
      '导出图鉴 JSON': '図鑑JSON出力',
      '导出图鉴 CSV': '図鑑CSV出力',
      '导入粘贴内容': 'JSONを取込',
      '重开新档': 'データ初期化',
      '关闭': '閉じる',
      '跳过': 'スキップ',
      '点卡片查看详情或分享': 'カードをタップして詳細やシェアを表示',
      '最新获得': '獲得順',
      '综合评分': '総合スコア',
      '寿命最长': '最長寿',
      '历史名人': '歴史人物',
      '统计': '統計',
    },
    ko: {
      ...enWords,
      '全部卡包': '전체 팩',
      '连开多包': '일괄 개봉',
      '连开 5 包': '5팩 개봉',
      '连开 10 包': '10팩 개봉',
      '全部开启': '모두 개봉',
      '确认连开': '개봉',
      '连开结果': '일괄 개봉 결과',
      '本地存档': '로컬 저장',
      '关闭': '닫기',
      '跳过': '건너뛰기',
      '历史名人': '역사 인물',
      '统计': '통계',
    },
  };
  // 为其余外语注入精确短语，防止命中通用「(.+)包」正则产生中英混译
  for (const [code] of api.LANGS) {
    if (code === 'zh' || code === 'zh-Hant' || extraLocales[code]) continue;
    extraLocales[code] = { '连开多包': 'Multi-open', '全部卡包': 'All packs', '连开 5 包': 'Open 5', '连开 10 包': 'Open 10', '跳过': 'Skip' };
  }
  api.addTranslations(extraLocales);

  // =========================================================
  // 1. F1: 底部卡包栏（滚轮横滚 + 鼠标拖拽 + 左右箭头 + 全部卡包）
  // =========================================================
  const trayWrap = byId('trayWrap');
  const tray = byId('tray');
  const trayShell = trayWrap?.querySelector('.tray-shell');

  let prevBtn = null;
  let nextBtn = null;
  let allPacksBtn = null;
  let batchPacksBtn = null;
  let packCoverObserver = null;
  let trayCtrlRaf = 0;

  function scheduleTrayControls() {
    if (trayCtrlRaf) return;
    trayCtrlRaf = requestAnimationFrame(() => {
      trayCtrlRaf = 0;
      updateTrayControls();
    });
  }

  function updateTrayControls() {
    if (!tray || !prevBtn || !nextBtn || !allPacksBtn) return;
    const owned = api.ownedPacks();
    const hasOverflow = tray.scrollWidth > tray.clientWidth + 4;
    prevBtn.hidden = !hasOverflow;
    nextBtn.hidden = !hasOverflow;
    if (hasOverflow) {
      prevBtn.disabled = tray.scrollLeft <= 2;
      nextBtn.disabled = tray.scrollLeft + tray.clientWidth >= tray.scrollWidth - 2;
    }
    allPacksBtn.hidden = batchPacksBtn.hidden = owned.length === 0;
    const countEl = allPacksBtn.querySelector('small');
    if (countEl) countEl.textContent = `×${owned.length}`;
  }

  function packCoverHtml(key) {
    return `<span class="mod-pack-foil"><img class="mod-pack-cover" data-mod-pack-cover="${api.safe(key)}" alt="" width="312" height="450" decoding="async"></span>`;
  }

  function loadPackCovers(root) {
    packCoverObserver?.disconnect();
    const covers = root.querySelectorAll('[data-mod-pack-cover]');
    const load = (cover) => { cover.src = api.packThumb(cover.dataset.modPackCover); };
    if (!('IntersectionObserver' in window)) {
      covers.forEach(load);
      return;
    }
    packCoverObserver = new IntersectionObserver((entries, observer) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (root.isConnected && target.isConnected) load(target);
      }
    }, { root, rootMargin: '100px 0px' });
    covers.forEach((cover) => packCoverObserver.observe(cover));
  }

  function openAllPacksDialog() {
    const owned = api.ownedPacks();
    const save = api.getSave();
    const current = save.currentPack;
    const itemsHtml = owned.map((key) => {
      const kind = api.packKind(key);
      const cards = api.packCards(key);
      const count = api.shownCount(key);
      const active = key === current;
      return `<button type="button" class="mod-pack-item${active ? ' active' : ''}" data-mod-select-pack="${api.safe(key)}"${active ? ' aria-current="true"' : ''}>
        ${packCoverHtml(key)}
        <span class="mod-pack-item-top">
          <span class="mod-pack-item-name">${api.safe(kind.name)}</span>
          <span class="mod-pack-item-count">×${count}</span>
        </span>
        <span class="mod-pack-item-meta">${cards}张/包${active ? ' · 当前' : ''}</span>
        <span class="mod-pack-item-meta">${api.packTiers(key).join(' · ')}</span>
      </button>`;
    }).join('');
    api.openDialog('全部卡包', `<div class="mod-pack-grid">${itemsHtml}</div>`);
    loadPackCovers(byId('dialog'));
  }

  if (trayWrap && tray && trayShell) {
    prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'mod-tray-nav';
    prevBtn.id = 'modTrayPrev';
    prevBtn.setAttribute('aria-label', '向左滚动卡包');
    prevBtn.textContent = '‹';
    prevBtn.hidden = true;

    nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'mod-tray-nav';
    nextBtn.id = 'modTrayNext';
    nextBtn.setAttribute('aria-label', '向右滚动卡包');
    nextBtn.textContent = '›';
    nextBtn.hidden = true;

    allPacksBtn = document.createElement('button');
    allPacksBtn.type = 'button';
    allPacksBtn.className = 'mod-all-packs-btn';
    allPacksBtn.id = 'modAllPacksBtn';
    allPacksBtn.innerHTML = '<span>全部</span><small></small>';
    allPacksBtn.hidden = true;

    batchPacksBtn = document.createElement('button');
    batchPacksBtn.type = 'button';
    batchPacksBtn.className = 'mod-all-packs-btn mod-batch-packs-btn';
    batchPacksBtn.id = 'modBatchPacksBtn';
    batchPacksBtn.setAttribute('aria-label', '批量开包');
    batchPacksBtn.title = '批量开包';
    batchPacksBtn.hidden = true;
    batchPacksBtn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 17.5V5.5a2 2 0 0 1 2-2h10"/><rect x="8" y="7" width="12" height="14" rx="2.2"/><path d="m11.5 13.9 2 2 3.8-4"/></svg>`;
    batchPacksBtn.addEventListener('click', () => openBatchPackPicker());

    trayWrap.insertBefore(prevBtn, trayShell);
    trayWrap.append(nextBtn, allPacksBtn, batchPacksBtn);

    prevBtn.addEventListener('click', () => {
      tray.scrollBy({ left: -Math.max(160, tray.clientWidth * 0.7), behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      tray.scrollBy({ left: Math.max(160, tray.clientWidth * 0.7), behavior: 'smooth' });
    });
    allPacksBtn.addEventListener('click', () => {
      api.sfx('nav');
      openAllPacksDialog();
    });

    // 鼠标滚轮直接横向滚动
    tray.addEventListener('wheel', (e) => {
      if (tray.scrollWidth <= tray.clientWidth + 2) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta !== 0) {
        e.preventDefault();
        tray.scrollLeft += delta;
        updateTrayControls();
      }
    }, { passive: false });

    // 鼠标左键按住拖拽滑动（位移超过 6px 拦截误点击）
    let dragging = false;
    let dragged = false;
    let startX = 0;
    let startScroll = 0;

    tray.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (tray.scrollWidth <= tray.clientWidth + 2) return;
      dragging = true;
      dragged = false;
      startX = e.clientX;
      startScroll = tray.scrollLeft;
    });

    window.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (!dragged && Math.abs(dx) > 6) {
        dragged = true;
        tray.classList.add('mod-dragging');
      }
      if (dragged) {
        tray.scrollLeft = startScroll - dx;
        updateTrayControls();
      }
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      tray.classList.remove('mod-dragging');
      if (dragged) {
        setTimeout(() => { dragged = false; }, 60);
      }
    };
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    tray.addEventListener('click', (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);

    tray.addEventListener('scroll', scheduleTrayControls, { passive: true });

    // 暂停滚出视口的卡包 mini-sway 动画，避免 20+ 卡包导致合成器掉帧
    const trayVisibilityObserver = typeof IntersectionObserver === 'function'
      ? new IntersectionObserver((entries) => {
          for (const entry of entries) {
            entry.target.classList.toggle('mod-offscreen', !entry.isIntersecting);
          }
        }, { root: tray, rootMargin: '40px' })
      : null;

    const observeTrayChildren = () => {
      if (!trayVisibilityObserver) return;
      for (const child of tray.children) trayVisibilityObserver.observe(child);
    };
    observeTrayChildren();

    new MutationObserver(() => {
      observeTrayChildren();
      scheduleTrayControls();
    }).observe(tray, { childList: true });
    window.addEventListener('resize', scheduleTrayControls);
  }

  // =========================================================
  // 2. F2: 连开多包按钮 + 原版撕包/翻卡动画 + 左上角跳过按钮 + 结果总览
  // =========================================================
  const stage = byId('stage');
  let multiOpenBtn = null;
  let skipRevealBtn = null;
  let lastBatchCards = [];
  let lastBatchDisplayIndices = [];
  let activeBatchResult = null;
  let activeSinglePackResult = null;
  let singleCeremonyActive = false;
  let batchPreviewState = null;

  // 档位 A: 结果总览单卡详情切换条（上一张 / 计数 / 下一张）+ 左右滑动切卡
  let batchNavEl = null;
  let batchPrevBtn = null;
  let batchNextBtn = null;
  let batchPosEl = null;
  const resultViewEl = byId('resultView');
  const shareRowEl = byId('shareRow');
  if (resultViewEl && shareRowEl) {
    batchNavEl = document.createElement('div');
    batchNavEl.className = 'mod-batch-nav';
    batchNavEl.id = 'modBatchNav';
    batchNavEl.hidden = true;
    batchNavEl.innerHTML = `
      <button type="button" class="mod-btn mod-batch-nav-btn" id="modBatchPrevBtn">‹ 上一张</button>
      <span class="mod-batch-nav-pos" id="modBatchNavPos">1 / 1</span>
      <button type="button" class="mod-btn mod-batch-nav-btn" id="modBatchNextBtn">下一张 ›</button>
    `;
    shareRowEl.insertAdjacentElement('beforebegin', batchNavEl);
    batchPrevBtn = byId('modBatchPrevBtn');
    batchNextBtn = byId('modBatchNextBtn');
    batchPosEl = byId('modBatchNavPos');

    batchPrevBtn.addEventListener('click', () => {
      if (!batchPreviewState || batchPreviewState.pos <= 0) return;
      api.sfx('flip');
      openBatchPreviewAt(batchPreviewState.pos - 1);
    });
    batchNextBtn.addEventListener('click', () => {
      if (!batchPreviewState || batchPreviewState.pos >= batchPreviewState.displayIndices.length - 1) return;
      api.sfx('flip');
      openBatchPreviewAt(batchPreviewState.pos + 1);
    });

    // 移动端/触控板在结果详情页左右滑动切换上一张 / 下一张
    let previewSwipe = null;
    resultViewEl.addEventListener('pointerdown', (e) => {
      if (!batchPreviewState || !e.isPrimary || e.button !== 0 || byId('dialog')?.open) return;
      if (e.target.closest('button, a, input, textarea')) return;
      previewSwipe = { id: e.pointerId, x: e.clientX, y: e.clientY };
    }, { passive: true });
    window.addEventListener('pointerup', (e) => {
      if (!previewSwipe || previewSwipe.id !== e.pointerId) return;
      const dx = e.clientX - previewSwipe.x;
      const dy = e.clientY - previewSwipe.y;
      previewSwipe = null;
      if (!batchPreviewState || api.getScreen() !== 'result' || byId('dialog')?.open) return;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && batchPreviewState.pos < batchPreviewState.displayIndices.length - 1) {
          api.sfx('flip');
          openBatchPreviewAt(batchPreviewState.pos + 1);
        } else if (dx > 0 && batchPreviewState.pos > 0) {
          api.sfx('flip');
          openBatchPreviewAt(batchPreviewState.pos - 1);
        }
      }
    }, { passive: true });
    window.addEventListener('pointercancel', () => { previewSwipe = null; }, { passive: true });
  }

  function updateBatchNavUI() {
    if (!batchNavEl) return;
    const active = !!(batchPreviewState && api.getScreen() === 'result' && batchPreviewState.displayIndices.length > 1);
    batchNavEl.hidden = !active;
    if (!active) return;
    const total = batchPreviewState.displayIndices.length;
    const pos = batchPreviewState.pos;
    if (batchPosEl) batchPosEl.textContent = `${pos + 1} / ${total}`;
    if (batchPrevBtn) {
      batchPrevBtn.disabled = pos <= 0;
      batchPrevBtn.textContent = `‹ ${api.tr('上一张')}`;
    }
    if (batchNextBtn) {
      batchNextBtn.disabled = pos >= total - 1;
      batchNextBtn.textContent = `${api.tr('下一张')} ›`;
    }
  }

  function openBatchPreviewAt(pos) {
    if (!batchPreviewState) return;
    const total = batchPreviewState.displayIndices.length;
    if (!total) return;
    const clamped = Math.min(Math.max(0, pos), total - 1);
    batchPreviewState.pos = clamped;
    const cardIdx = batchPreviewState.displayIndices[clamped];
    const person = lastBatchCards[cardIdx];
    if (!person) return;
    api.renderPerson(person, 'batch', false);
    updateBatchNavUI();
  }

  function exitBatchPreview(reopenSummary = false) {
    if (batchNavEl) batchNavEl.hidden = true;
    const ctx = batchPreviewState;
    batchPreviewState = null;
    if (reopenSummary && ctx?.summaryObj) {
      const highlightIdx = ctx.displayIndices[ctx.pos];
      api.show('home');
      renderBatchResultDialog(ctx.summaryObj, ctx.onlyNew, {
        highlightIdx,
        scrollTop: ctx.dialogScrollTop,
        renderedCount: ctx.renderedCount,
      });
    }
  }

  window.__onBatchPreviewBack = () => exitBatchPreview(true);

  for (const navId of ['homeButton', 'binderButton', 'marketButton', 'trophyButton', 'giftButton']) {
    byId(navId)?.addEventListener('click', () => {
      if (batchPreviewState) exitBatchPreview(false);
    });
  }

  skipRevealBtn = document.createElement('button');
  skipRevealBtn.type = 'button';
  skipRevealBtn.className = 'mod-skip-btn';
  skipRevealBtn.id = 'modSkipRevealBtn';
  skipRevealBtn.innerHTML = '<span>跳过</span><span aria-hidden="true">⏭</span>';
  skipRevealBtn.hidden = true;
  document.body.appendChild(skipRevealBtn);

  skipRevealBtn.addEventListener('click', () => {
    api.sfx('nav');
    api.skipReveal();
  });

  // 桌面端快捷键：结果检视态支持 ←/→ 切卡与 Esc 返回总览；翻卡态支持 Space/→ 翻下一张与 Esc 跳过动画
  document.addEventListener('keydown', (e) => {
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (byId('dialog')?.open) return;
    if (batchPreviewState && api.getScreen() === 'result') {
      if (e.key === 'Escape') {
        e.preventDefault();
        api.sfx('nav');
        exitBatchPreview(true);
        return;
      }
      if (e.key === 'ArrowLeft' && batchPreviewState.pos > 0) {
        e.preventDefault();
        api.sfx('flip');
        openBatchPreviewAt(batchPreviewState.pos - 1);
        return;
      }
      if (e.key === 'ArrowRight' && batchPreviewState.pos < batchPreviewState.displayIndices.length - 1) {
        e.preventDefault();
        api.sfx('flip');
        openBatchPreviewAt(batchPreviewState.pos + 1);
        return;
      }
      return;
    }
    if (e.key === 'Escape' && skipRevealBtn && !skipRevealBtn.hidden) {
      e.preventDefault();
      api.sfx('nav');
      api.skipReveal();
    } else if ((e.key === ' ' || e.key === 'ArrowRight') && api.getScreen() === 'result') {
      const again = byId('againButton');
      if (again && !again.closest('[hidden]') && !again.classList.contains('waiting')) {
        e.preventDefault();
        again.click();
      }
    }
  });

  window.addEventListener('game:pack-opened', (ev) => {
    const detail = ev.detail;
    if (!detail || !Array.isArray(detail.cards) || detail.cards.length <= 1) return;
    if (!activeBatchResult) {
      activeSinglePackResult = detail;
      if (skipRevealBtn) skipRevealBtn.hidden = false;
    }
  });

  window.addEventListener('game:single-ceremony', (ev) => {
    singleCeremonyActive = !!ev.detail?.active;
    if (!skipRevealBtn) return;
    const keepForMulti = !!activeBatchResult || !!activeSinglePackResult || (api.getRevealRemaining?.() ?? 0) > 0;
    skipRevealBtn.hidden = !(singleCeremonyActive || keepForMulti);
  });

  window.addEventListener('game:reveal-state', (ev) => {
    const d = ev.detail || {};
    if (d.source !== 'batch' && batchPreviewState) {
      exitBatchPreview(false);
    }
    if (!skipRevealBtn) return;
    const inMultiReveal = d.source === 'home' && (d.total > 1 || !!activeBatchResult || !!activeSinglePackResult);
    const inSingleCeremony = d.source === 'home' && singleCeremonyActive;
    skipRevealBtn.hidden = !(inMultiReveal || inSingleCeremony);
  });

  window.addEventListener('game:reveal-end', (ev) => {
    singleCeremonyActive = false;
    if (skipRevealBtn) skipRevealBtn.hidden = true;
    updateMultiOpenButton();
    updateTrayControls();
    if (activeBatchResult) {
      const done = activeBatchResult;
      activeBatchResult = null;
      activeSinglePackResult = null;
      renderBatchResultDialog(done);
    } else if (activeSinglePackResult) {
      const done = activeSinglePackResult;
      activeSinglePackResult = null;
      if (ev?.detail?.skipped) {
        renderBatchResultDialog(done);
      }
    }
  });

  function canBatchOpenCurrent() {
    const save = api.getSave();
    const key = save.currentPack;
    if (!key) return { ok: false, key, count: 0 };
    const kindCode = String(key).split(':')[0];
    if (kindCode === 'past' || kindCode === 'namesake') return { ok: false, key, count: 0 };
    const count = api.shownCount(key);
    return { ok: count >= 2, key, count };
  }

  function updateMultiOpenButton() {
    if (!multiOpenBtn) return;
    const { ok, count } = canBatchOpenCurrent();
    multiOpenBtn.hidden = !ok;
    const badge = multiOpenBtn.querySelector('.mod-badge-num');
    if (badge) badge.textContent = `×${count}`;
  }

  function openBatchConfigDialog() {
    const { ok, key, count } = canBatchOpenCurrent();
    if (!ok) return;
    const kind = api.packKind(key);
    const cardsPerPack = api.packCards(key);
    const presets = [];
    if (count >= 5) presets.push(`<button type="button" class="mod-btn primary" data-mod-batch="5">连开 5 包</button>`);
    if (count >= 10) presets.push(`<button type="button" class="mod-btn primary" data-mod-batch="10">连开 10 包</button>`);
    const max = Math.min(count, api.batchOpenLimit());
    presets.push(`<button type="button" class="mod-btn" data-mod-batch="${max}">${max === count ? '全部开启' : '本批最多'}（×${max}）</button>`);

    const defaultVal = Math.min(max, 5);
    api.openDialog(
      '连开多包',
      `<div class="mod-batch-box">
        <p class="mod-batch-info">${api.safe(kind.name)} · ${cardsPerPack}张/包 · 当前库存 <strong>×${count}</strong>${max < count ? ` · 每批最多 ${max} 包` : ''}</p>
        <div class="mod-batch-presets">${presets.join('')}</div>
        <div class="mod-batch-custom">
          <input type="number" inputmode="numeric" class="mod-input" id="modBatchCountInput" min="1" max="${max}" value="${defaultVal}" placeholder="输入 1~${max}" aria-label="自定义包数">
          <button type="button" class="mod-btn primary" data-mod-batch="custom">确认连开</button>
        </div>
      </div>`
    );
  }

  let allOpenPlan = null;
  let allOpenSelection = [];
  let allOpenConfirmClick = null;

  const batchPackShelves = { all: '全部', normal: '普通', blue: '稀有', purple: '超稀有', gold: '黄金' };
  let batchPackShelf = 'all';

  function openBatchPackPicker(previous = [], message = '', shelf = 'all') {
    allOpenPlan = null;
    const eligible = new Map(api.batchOpenPlan());
    const selected = new Set(previous.map(([key]) => key));
    const stockedShelves = new Set();
    const eligibleShelves = new Set();
    const rows = api.ownedPacks().map((key) => {
      const kind = api.packKind(key);
      const packShelf = kind.shelf || 'normal';
      const count = api.shownCount(key);
      const cards = api.packCards(key);
      const enabled = eligible.has(key);
      if (count > 0) stockedShelves.add(packShelf);
      if (enabled) eligibleShelves.add(packShelf);
      const note = count > 0 ? `剩余 ${count} 包 · 预计 ${count * cards} 张` : '暂无库存';
      return `<label class="mod-batch-pack-row" data-pack-shelf="${packShelf}">
        <input type="checkbox" value="${api.safe(key)}"${enabled ? selected.has(key) ? ' checked' : '' : ' disabled'}>
        ${packCoverHtml(key)}
        <span class="mod-batch-pack-label"><span>${api.safe(kind.name)} · 每包 ${cards} 张</span><small>${note}${!enabled && count > 0 ? ' · 需单独开' : ''}</small></span>
        <span class="mod-batch-pack-tick" aria-hidden="true"></span>
      </label>`;
    }).join('');
    batchPackShelf = eligibleShelves.has(shelf) ? shelf : 'all';
    const filters = Object.entries(batchPackShelves).map(([key, label]) => {
      const disabled = key !== 'all' && !eligibleShelves.has(key);
      const reason = stockedShelves.has(key) ? '需单独开' : '无库存';
      return `<button type="button" class="mod-btn" data-mod-pack-shelf="${key}" aria-pressed="false"${disabled ? ' disabled' : ''}>${label}${disabled ? `<small>${reason}</small>` : ''}</button>`;
    }).join('');
    api.openDialog('批量开包', `<div class="mod-batch-picker">
      <div class="mod-batch-picker-tools">
        <div class="mod-batch-picker-filters" role="group" aria-label="卡包品质">${filters}</div>
        <div class="mod-batch-picker-actions">
          <button type="button" class="mod-btn" data-mod-pick-packs="all">全选</button>
          <button type="button" class="mod-btn" data-mod-pick-packs="none">清空</button>
        </div>
      </div>
      ${message ? `<p class="mod-batch-picker-status" role="status">${api.safe(message)}</p>` : ''}
      <div class="mod-batch-pack-list" id="modBatchPackList">${rows || '<p>暂时没有可开的卡包</p>'}</div>
      <div class="mod-batch-picker-foot">
        <strong id="modBatchPickedCount" aria-live="polite"></strong>
        <button type="button" class="mod-btn primary" data-mod-review-packs>确认所选</button>
      </div>
    </div>`, null, { navigation: 'root', dismissOnBackdrop: true });
    updateBatchPicker();
    loadPackCovers(byId('modBatchPackList'));
  }

  function updateBatchPicker(selection) {
    const list = byId('modBatchPackList');
    for (const filter of dialog.querySelectorAll('[data-mod-pack-shelf]')) {
      filter.setAttribute('aria-pressed', String(filter.dataset.modPackShelf === batchPackShelf));
    }
    for (const row of list.querySelectorAll('.mod-batch-pack-row')) {
      row.hidden = batchPackShelf !== 'all' && row.dataset.packShelf !== batchPackShelf;
    }
    const boxes = [...list.querySelectorAll('input:enabled')];
    const visible = boxes.filter(box => !box.closest('.mod-batch-pack-row').hidden);
    if (selection === 'all') {
      for (const box of visible) box.checked = true;
    } else if (selection === 'none') {
      for (const box of boxes) {
        box.checked = false;
        box.closest('.mod-batch-pack-row').querySelector('.mod-pack-foil').classList.remove('touch-shine');
      }
    }
    const selectedKeys = new Set(boxes.filter(box => box.checked).map(box => box.value));
    const selected = api.batchOpenPlan().filter(([key]) => selectedKeys.has(key));
    const batch = api.fitBatchOpenPlan(selected);
    const packs = batch.reduce((sum, [, count]) => sum + count, 0);
    const cards = batch.reduce((sum, [key, count]) => sum + count * api.packCards(key), 0);
    const remaining = selected.reduce((sum, [, count]) => sum + count, 0) - packs;
    byId('modBatchPickedCount').textContent = remaining
      ? `本次 ${packs} 包，预计 ${cards} 张，剩余 ${remaining} 包可下次开`
      : `已选 ${packs} 包，预计 ${cards} 张`;
    const selectAll = dialog.querySelector('[data-mod-pick-packs="all"]');
    selectAll.textContent = batchPackShelf === 'all' ? '全选' : '全选本档';
    selectAll.disabled = visible.every(box => box.checked);
    dialog.querySelector('[data-mod-pick-packs="none"]').disabled = !packs;
    const review = dialog.querySelector('[data-mod-review-packs]');
    review.textContent = packs ? `确认所选 · 预计 ${cards} 张` : '确认所选';
    review.disabled = !packs;
  }

  function openAllConfirmation() {
    const selected = new Set([...byId('modBatchPackList').querySelectorAll('input:checked')].map(box => box.value));
    const inventory = api.batchOpenPlan().filter(([key]) => selected.has(key));
    const plan = api.fitBatchOpenPlan(inventory);
    if (inventory.length !== selected.size || !plan.length) {
      openBatchPackPicker(plan, '卡包库存有变化，请重新核对。', batchPackShelf);
      return;
    }
    allOpenPlan = plan;
    allOpenSelection = inventory;
    packCoverObserver?.disconnect();
    const total = plan.reduce((sum, [, count]) => sum + count, 0);
    const cards = plan.reduce((sum, [key, count]) => sum + count * api.packCards(key), 0);
    const remaining = inventory.reduce((sum, [, count]) => sum + count, 0) - total;
    const rows = plan.map(([key, count]) => `<li><span>${api.safe(api.packKind(key).name)} · ${api.packCards(key)} 张/包</span><strong>×${count}</strong></li>`);
    api.openDialog('确认开包', `<div class="mod-batch-box">
      <p class="mod-batch-info">消耗 <strong>${total} 包</strong>，获得 <strong>${cards} 张卡</strong>。</p>
      ${remaining ? `<p class="mod-batch-info">托管每批最多 ${api.batchOpenLimit()} 包，剩余 ${remaining} 包留在库存，下次可继续开。</p>` : ''}
      <ul class="mod-all-open-list">${rows.join('')}</ul>
      <p class="mod-batch-info" id="modAllOpenStatus" role="status" hidden></p>
      <div class="mod-all-open-actions"><button type="button" class="mod-btn" data-mod-open-all-back>返回修改</button>
        <button type="button" class="mod-btn primary" data-mod-confirm-open-all>确认开 ${total} 包 · ${cards} 张</button></div>
    </div>`, () => openBatchPackPicker(inventory, '', batchPackShelf));
    byId('dialogTitle').focus({ preventScroll: true });
  }

  async function runOpenAll(button, event) {
    if (!allOpenPlan?.length || button.disabled) return;
    const plan = allOpenPlan;
    allOpenPlan = null;
    const bounds = event.detail > 0 ? button.getBoundingClientRect() : null;
    button.disabled = true;
    const res = await api.batchOpenAllPacks(plan);
    if (res?.error === 'hosted') { allOpenPlan = plan; button.disabled = false; return; }
    if (res?.error === 'batch-limit') {
      openBatchPackPicker(plan, `托管每批最多 ${api.batchOpenLimit()} 包，请重新确认本次数量。`, batchPackShelf);
      return;
    }
    if (!res) {
      openBatchPackPicker(plan, '卡包库存有变化，请重新核对。', batchPackShelf);
      return;
    }
    if (res.error === 'storage') {
      allOpenPlan = plan;
      button.disabled = false;
      const status = byId('modAllOpenStatus');
      status.textContent = '本机存档未写入，卡包未扣除。请检查浏览器存储后重试。';
      status.hidden = false;
      return;
    }
    renderBatchResultDialog({ ...res, allPacks: true });
    // The second tap can land on a result under the old confirm button.
    allOpenConfirmClick = bounds && { bounds, grid: byId('modSummaryGrid'), until: performance.now() + 500 };
    updateMultiOpenButton();
    updateTrayControls();
    byId('dialogTitle').focus({ preventScroll: true });
  }

  let batchOnlyNew = false;
  let batchCanvasObserver = null;

  function renderBatchResultDialog(res, onlyNew = false, opts = null) {
    batchOnlyNew = onlyNew;
    lastBatchCards = res.cards.slice().sort((a, b) => b.tier - a.tier || b.score - a.score);
    const newSet = new Set(res.newKeys);
    const tierCounts = [0, 0, 0, 0, 0];
    for (const p of lastBatchCards) tierCounts[p.tier]++;

    const pills = [
      `<span class="mod-summary-pill">开启 ${res.openedPacks} 包 · 共 ${lastBatchCards.length} 张</span>`,
      `<span class="mod-summary-pill">新收录 ${res.newKeys.length} 张</span>`,
    ];
    if (res.levelAfter > res.levelBefore) {
      pills.push(`<span class="mod-summary-pill lvup">等级 ${res.levelBefore} → ${res.levelAfter}</span>`);
    }
    for (let t = 4; t >= 0; t--) {
      if (tierCounts[t] > 0) {
        const rk = api.RARITIES[t].key;
        pills.push(`<span class="rarity ${rk}">${rk} ×${tierCounts[t]}</span>`);
      }
    }
    if (res.newKeys.length > 0 && res.newKeys.length < lastBatchCards.length) {
      pills.push(`<button type="button" class="mod-summary-filter" data-mod-batch-only-new="1" aria-pressed="${onlyNew}">只看新卡</button>`);
    }

    const displayIndices = [];
    for (let i = 0; i < lastBatchCards.length; i++) {
      if (onlyNew && !newSet.has(api.personKey(lastBatchCards[i]))) continue;
      displayIndices.push(i);
    }
    lastBatchDisplayIndices = displayIndices;

    const cardHtml = (idx) => {
      const p = lastBatchCards[idx];
      const k = api.personKey(p);
      const rk = api.RARITIES[p.tier].key;
      const ageText = p.age >= 12 ? `${Math.floor(p.age / 12)}岁` : `${p.age}个月`;
      return `<button type="button" class="mod-result-card ${rk}" data-mod-open-batch-card="${idx}">
        ${newSet.has(k) ? '<span class="mod-new-tag">新卡</span>' : ''}
        <span class="mod-result-thumb"><canvas width="336" height="176" data-mod-batch-canvas="${idx}" aria-hidden="true"></canvas></span>
        <span class="mod-result-name">${api.safe(api.nameOf(p))}</span>
        <span class="mod-result-sub">${api.safe(p.place)} · ${ageText}</span>
        <span class="mod-result-foot"><span class="rarity ${rk}">${rk} ${p.score}</span><span class="mod-result-sub">${api.safe(p.role)}</span></span>
      </button>`;
    };

    window.__lastBatchSummaryObj = res;
    api.openDialog(
      res.allPacks ? '批量开包结果' : res.singleMultiPack ? '开包结果' : '连开结果',
      `<div class="mod-summary-head">${pills.join('')}</div>
      <p class="mod-batch-info" style="margin-bottom:8px">点卡片查看详情或分享</p>
      <div class="mod-summary-grid" id="modSummaryGrid"></div>
      <div style="margin-top:10px;display:flex;justify-content:flex-end"><button type="button" class="mod-btn" data-mod-close-dialog="1">关闭</button></div>`
    );

    batchCanvasObserver?.disconnect();
    batchCanvasObserver = null;
    const dialog = byId('dialog');
    const grid = byId('modSummaryGrid');
    const cards = lastBatchCards;
    const paintCanvas = (canvas) => {
      if (canvas.dataset.painted) return;
      canvas.dataset.painted = '1';
      const person = cards[Number(canvas.dataset.modBatchCanvas)];
      if (person) api.portrait(canvas, person);
    };
    const observer = typeof IntersectionObserver === 'function' && displayIndices.length > 16
      ? new IntersectionObserver((entries, source) => {
        for (const entry of entries) {
          if (entry.isIntersecting && grid.isConnected && dialog.open) {
            paintCanvas(entry.target);
            source.unobserve(entry.target);
          }
        }
      }, { root: dialog, rootMargin: '160px' })
      : null;
    batchCanvasObserver = observer;

    const chunkSize = 96;
    let rendered = 0;
    function appendCards(end) {
      const template = document.createElement('template');
      template.innerHTML = displayIndices.slice(rendered, end).map(cardHtml).join('');
      const canvases = [...template.content.querySelectorAll('canvas')];
      grid.append(template.content);
      for (const canvas of canvases) observer ? observer.observe(canvas) : paintCanvas(canvas);
      rendered = end;
    }
    // Restore enough rows before assigning scrollTop, otherwise the browser clamps it.
    const restoreTo = opts ? Math.max(opts.renderedCount || 0, displayIndices.indexOf(opts.highlightIdx) + 1) : 0;
    appendCards(Math.min(displayIndices.length, Math.max(chunkSize, restoreTo)));
    function appendNextFrame() {
      if (!dialog.open || !grid.isConnected) return;
      appendCards(Math.min(displayIndices.length, rendered + chunkSize));
      if (rendered < displayIndices.length) requestAnimationFrame(appendNextFrame);
    }
    if (rendered < displayIndices.length) requestAnimationFrame(appendNextFrame);

    if (opts) {
      // WebKit 在弹窗打开的同一帧可能丢掉 scrollTop，下一帧直接用记录值恢复。
      requestAnimationFrame(() => {
        if (!dialog.open || !grid.isConnected) return;
        if (typeof opts.scrollTop === 'number') dialog.scrollTop = opts.scrollTop;
        const targetBtn = grid.querySelector(`[data-mod-open-batch-card="${opts.highlightIdx}"]`);
        if (!targetBtn) return;
        const targetCanvas = targetBtn.querySelector('canvas[data-mod-batch-canvas]');
        if (targetCanvas) paintCanvas(targetCanvas);
        targetBtn.classList.add('mod-result-card-focus');
        setTimeout(() => targetBtn.classList.remove('mod-result-card-focus'), 1500);
      });
    }
  }

  async function runBatchOpen(count) {
    const { ok, key } = canBatchOpenCurrent();
    if (!ok) return;
    const res = await api.batchOpenPacks(key, count, { animate: true });
    if (res?.error === 'hosted') return;
    if (!res) return;
    if (res.error === 'storage') {
      const body = byId('dialogBody');
      if (!byId('modBatchStorageError')) {
        const status = document.createElement('p');
        status.id = 'modBatchStorageError';
        status.className = 'mod-batch-info';
        status.setAttribute('role', 'status');
        status.textContent = '本机存档未写入，卡包未扣除。请检查浏览器存储后重试。';
        body.append(status);
      }
      return;
    }
    if (res.showSummary) {
      renderBatchResultDialog(res);
      return;
    }
    api.closeDialog();
    activeSinglePackResult = null;
    activeBatchResult = res;
    if (skipRevealBtn) skipRevealBtn.hidden = false;
    updateMultiOpenButton();
    updateTrayControls();
  }

  if (stage) {
    multiOpenBtn = document.createElement('button');
    multiOpenBtn.type = 'button';
    multiOpenBtn.className = 'mod-multi-open-btn';
    multiOpenBtn.id = 'modMultiOpenBtn';
    multiOpenBtn.innerHTML = '<span>连开多包</span><span class="mod-badge-num"></span>';
    multiOpenBtn.hidden = true;
    stage.appendChild(multiOpenBtn);

    multiOpenBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      api.sfx('nav');
      openBatchConfigDialog();
    });

    const pileCount = byId('pileCount');
    if (pileCount) {
      new MutationObserver(() => updateMultiOpenButton()).observe(pileCount, {
        childList: true,
        characterData: true,
        subtree: true,
        attributes: true,
      });
    }
  }

  // =========================================================
  // 3. P2-10: 本地存档管理面板（替换原「关于」里的 404 死链）
  // =========================================================
  function downloadTextFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function exportCardsJson() {
    const cards = api.exportCollectedCards();
    downloadTextFile(
      JSON.stringify(cards, null, 2) + '\n',
      `100bcards-collection-${cards.length}.json`,
      'application/json;charset=utf-8'
    );
    return cards;
  }

  function exportCardsCsv() {
    const cards = api.exportCollectedCards();
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const headers = ['key', 'id', 'name', 'tier', 'score', 'place', 'era', 'birth', 'year', 'ageMonths', 'role', 'favorite', 'wish'];
    const rows = [
      headers.join(','),
      ...cards.map((c) => headers.map((h) => esc(c[h])).join(',')),
    ];
    downloadTextFile(
      '\uFEFF' + rows.join('\r\n') + '\r\n',
      `100bcards-collection-${cards.length}.csv`,
      'text/csv;charset=utf-8'
    );
    return cards;
  }

  window.exportMyCards = exportCardsJson;

  let resetArmed = false;
  function openLocalSaveDialog() {
    resetArmed = false;
    const save = api.getSave();
    const st = sync?.status?.() || {};
    const modeLine = st.isTauri
      ? `存储模式：桌面客户端原生存档（<code>${api.safe(st.dataDir || 'data/save.json')}</code>）`
      : st.isLocalServer
        ? `存储模式：本地硬盘实时同步（<code>data/save.json</code> · rev ${st.rev}）`
        : st.boundFile
          ? `存储模式：浏览器本地存储 + 已绑定文件 <code>${api.safe(st.boundFile)}</code>`
          : '存储模式：浏览器 localStorage（可随时下载 JSON 备份）';
    const extraBtnHtml = st.isTauri
      ? '<button type="button" class="mod-btn" data-mod-save="openDir">打开存档文件夹</button>'
      : !st.isLocalServer && typeof window.showSaveFilePicker === 'function'
        ? '<button type="button" class="mod-btn" data-mod-save="bind">绑定本地自动同步文件</button>'
        : '';

    api.openDialog(
      '本地存档',
      `<div class="mod-save-panel">
        <div class="mod-save-status">
          <div>${modeLine}</div>
          <div>当前进度：已开启 <strong>${save.draws}</strong> 包 · 已收录 <strong>${save.keys.length}</strong> 张卡 · <strong>${save.favorites.length}</strong> 张收藏 · <strong>${save.level?.lv ?? 1}</strong> 级</div>
          <div>兼容性：主存档与分享码和官网 100% 双向互通</div>
        </div>
        <div class="mod-save-actions">
          <button type="button" class="mod-btn primary" data-mod-save="backup">下载存档备份</button>
          <button type="button" class="mod-btn" data-mod-save="importFile">导入存档文件</button>
          <button type="button" class="mod-btn" data-mod-save="copyOfficialCmd">从官方站提取存档</button>
          <button type="button" class="mod-btn" data-mod-save="copyReverseCmd">反向写回官方站</button>
          <button type="button" class="mod-btn" data-mod-save="exportJson">导出图鉴 JSON</button>
          <button type="button" class="mod-btn" data-mod-save="exportCsv">导出图鉴 CSV</button>
          ${extraBtnHtml}
          <button type="button" class="mod-btn danger" id="modResetBtn" data-mod-save="reset">重开新档</button>
        </div>
        <div class="mod-save-paste">
          <textarea class="mod-input" id="modSavePasteInput" placeholder="粘贴官网或本地存档 JSON 后点下方导入"></textarea>
          <button type="button" class="mod-btn" data-mod-save="importPaste">导入粘贴内容</button>
          <p class="mod-save-msg" id="modSaveMsg" role="status"></p>
        </div>
        <input type="file" id="modSaveFileInput" accept=".json,.txt,application/json,text/plain" hidden>
      </div>`
    );
  }

  function showImportError(message, msgEl = byId('modSaveMsg')) {
    if (!msgEl) return;
    msgEl.textContent = message;
    msgEl.classList.add('err');
  }

  function previewSaveImport(raw, trigger) {
    raw = raw.trim();
    if (!raw) {
      showImportError('存档内容是空的。请粘贴完整的存档，或选择重新导出的备份文件。');
      return;
    }

    const badJson = '这份存档的格式有误。请重新导出备份，或重新复制完整的存档内容。';
    const badSave = '这份存档格式不对，缺少有效的卡片列表或开包次数。请选择从 100bcards 导出的存档备份。';
    const importFailed = '导入失败。请检查存储空间和写入权限后重试，并保留原备份。';
    if (window.CloudSync?.openImportText) {
      try {
        window.CloudSync.openImportText(raw);
      } catch (err) {
        showImportError(err instanceof SyntaxError ? badJson
          : /存档格式无效|存档缺少/.test(err?.message) ? badSave : importFailed);
      }
      return;
    }

    let incoming;
    try {
      incoming = JSON.parse(raw);
    } catch {
      showImportError(badJson);
      return;
    }
    if (!Array.isArray(incoming?.keys) || !Number.isFinite(incoming.draws)) {
      showImportError(badSave);
      return;
    }

    let importing = false;
    api.openDialog('确认导入存档', `<div class="mod-save-panel">
      <div class="mod-save-status">导入会覆盖本机当前存档。取消可返回存档面板，保留当前进度。</div>
      <div class="mod-save-actions">
        <button type="button" class="mod-btn" id="modSaveImportCancel">取消</button>
        <button type="button" class="mod-btn danger" id="modSaveImportConfirm">确认导入并覆盖</button>
      </div>
      <p class="mod-save-msg" id="modSaveMsg" role="status"></p>
    </div>`, null, { trigger, canLeave: () => !importing });

    const cancel = byId('modSaveImportCancel');
    const confirm = byId('modSaveImportConfirm');
    const msgEl = byId('modSaveMsg');
    cancel.addEventListener('click', api.leaveDialogPage);
    confirm.addEventListener('click', async () => {
      importing = true;
      confirm.disabled = cancel.disabled = true;
      msgEl.classList.remove('err');
      msgEl.textContent = '正在导入存档…';
      try {
        await sync.importSave(incoming);
      } catch {
        showImportError(importFailed, msgEl);
        importing = false;
        confirm.disabled = cancel.disabled = false;
      }
    });
  }

  window.__onShowAbout = () => {
    openLocalSaveDialog();
    return true;
  };

  // =========================================================
  // 4. P2-11: 图鉴搜索与排序
  // =========================================================
  const binderView = byId('binderView');
  const tierFilter = byId('tierFilter');
  const binderList = byId('binderList');
  const binderPager = byId('binderPager');
  const favoritesTab = byId('favoritesTab');

  let binderQuery = '';
  let binderSort = 'recent';
  let binderHistOnly = false;
  let binderStatsOpen = false;
  let modBinderPage = 0;
  let binderTagFilters = new Map();
  const { getBinderCardMeta, getBinderTagCatalog } = api;

  api.addTranslations({ en: {
    '天赋筛选': 'Talent filters', '搜索天赋': 'Search talents', '天赋': 'Talent',
    '已选天赋': 'Selected talents', '任意档位': 'Any tier', '无匹配天赋': 'No matching talents',
    '添加': 'Add', '移除': 'Remove', '清空': 'Clear',
  } });
  let modFavOnly, modTier;

  const BINDER_SORT_LABELS = {
    recent: '最新获得',
    scoreDesc: '综合评分',
    birthAsc: '出生早到晚',
    birthDesc: '出生晚到早',
    lifeDesc: '寿命从长到短',
    attr0: '体质从高到低',
    attr1: '智力从高到低',
    attr2: '幸福从高到低',
    attr3: '名气从高到低',
    attr4: '相貌从高到低',
    attr5: '运气从高到低',
  };

  function isBinderModActive() {
    return binderQuery.trim().length > 0 || binderSort !== 'recent' || binderHistOnly || binderTagFilters.size > 0;
  }

  function getNativeBinderFilter() {
    const favOnly = favoritesTab?.getAttribute('aria-pressed') === 'true';
    const activeTierBtn = tierFilter?.querySelector('button[aria-pressed="true"]');
    const tier = activeTierBtn ? Number(activeTierBtn.dataset.tier) : null;
    return { favOnly, tier: Number.isInteger(tier) ? tier : null };
  }

  function renderModBinder() {
    const hitTip = byId('modBinderHitTip');
    if (!isBinderModActive()) {
      if (hitTip) hitTip.hidden = true;
      return false;
    }

    const save = api.getSave();
    const favored = new Set(save.favorites);
    const { favOnly, tier } = getNativeBinderFilter();
    if (favOnly !== modFavOnly || tier !== modTier) modBinderPage = 0;
    modFavOnly = favOnly;
    modTier = tier;
    const q = binderQuery.trim().toLowerCase();
    const tagFilters = [...binderTagFilters];

    let keys = favOnly ? save.keys.filter((k) => favored.has(k)) : save.keys.slice();
    const metas = [];
    for (let i = 0; i < keys.length; i++) {
      const m = getBinderCardMeta(keys[i]);
      if (!m) continue;
      if (tier !== null && m.tier !== tier) continue;
      if (binderHistOnly && !m.isHistorical) continue;
      if (!tagFilters.every(([i, tier]) => m.tags.some(tag => tag.i === i && (tier === 'any' || tag.tier === tier)))) continue;
      if (q && !m.haystack.includes(q)) continue;
      metas.push({ ...m, order: i });
    }

    if (binderSort === 'scoreDesc') {
      metas.sort((a, b) => b.score - a.score || b.tier - a.tier || b.order - a.order);
    } else if (binderSort === 'birthAsc') {
      metas.sort((a, b) => a.birth - b.birth || b.score - a.score);
    } else if (binderSort === 'birthDesc') {
      metas.sort((a, b) => b.birth - a.birth || b.score - a.score);
    } else if (binderSort === 'lifeDesc') {
      metas.sort((a, b) => b.life - a.life || b.score - a.score || b.order - a.order);
    } else if (binderSort.startsWith('attr')) {
      const idx = Number(binderSort.slice(4));
      metas.sort((a, b) => (b.attrs[idx] - a.attrs[idx]) || b.score - a.score || b.order - a.order);
    } else {
      metas.sort((a, b) => b.order - a.order);
    }

    if (hitTip) {
      hitTip.hidden = false;
      const sortLabel = BINDER_SORT_LABELS[binderSort] ? api.tr(BINDER_SORT_LABELS[binderSort]) : '';
      const parts = [`${metas.length}`];
      if (binderHistOnly) parts.push(api.tr('仅历史名人'));
      if (binderSort !== 'recent' && sortLabel) parts.push(sortLabel);
      hitTip.textContent = api.getLang() === 'zh'
        ? `筛选命中 ${parts[0]} 张卡${parts.length > 1 ? ' · ' + parts.slice(1).join(' · ') : ''}`
        : `${parts[0]} cards${parts.length > 1 ? ' · ' + parts.slice(1).join(' · ') : ''}`;
    }

    const pageSize = 20;
    const pages = Math.max(1, Math.ceil(metas.length / pageSize));
    modBinderPage = Math.min(Math.max(0, modBinderPage), pages - 1);
    binderPager.hidden = pages <= 1;
    binderPager.innerHTML =
      `<button type="button" data-mod-binder-page="-1" aria-label="上一页" ${modBinderPage ? '' : 'disabled'}>` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
      `<span><b>${modBinderPage + 1}</b> / ${pages}</span>` +
      `<button type="button" data-mod-binder-page="1" aria-label="下一页" ${modBinderPage < pages - 1 ? '' : 'disabled'}>` +
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';

    const slice = metas.slice(modBinderPage * pageSize, (modBinderPage + 1) * pageSize);
    api.renderBinderRows(slice.map(m => m.key), favored, '无匹配卡片', () => metas.map(m => m.key));
    return true;
  }

  function openBinderTagFilters(trigger) {
    const draft = new Map(binderTagFilters);
    const catalog = getBinderTagCatalog();
    const names = new Map(catalog.map(({i, name}) => [i, name]));
    const tierOptions = '<option value="any">任意档位</option>' + api.RARITIES.slice(1).map(({key}, i) =>
      `<option value="${i + 1}">${key}</option>`).join('');
    api.openDialog('天赋筛选', `
      <div class="mod-binder-tag-filter">
        <label for="modBinderTagSearch">搜索天赋</label>
        <input type="search" id="modBinderTagSearch" autocomplete="off">
        <div class="mod-binder-tag-picker">
          <select id="modBinderTagChoice" aria-label="天赋"></select>
          <button type="button" data-binder-tag-add>添加</button>
        </div>
        <ul class="mod-binder-tag-selected" aria-label="已选天赋"></ul>
        <div class="mod-binder-tag-actions">
          <button type="button" data-binder-tag-clear>清空</button>
          <button type="button" data-binder-tag-cancel>取消</button>
          <button type="button" class="claim" data-binder-tag-apply>确认</button>
        </div>
      </div>`);
    const panel = byId('modBinderTagSearch').closest('.mod-binder-tag-filter');
    const search = byId('modBinderTagSearch');
    const choice = byId('modBinderTagChoice');
    const add = panel.querySelector('[data-binder-tag-add]');
    const selected = panel.querySelector('.mod-binder-tag-selected');

    function renderChoices() {
      const q = search.value.trim().toLowerCase();
      const matches = catalog.filter(({i, name}) => !draft.has(i) && name.toLowerCase().includes(q));
      choice.replaceChildren(...matches.map(({i, name}) => new Option(name, i)));
      choice.disabled = add.disabled = matches.length === 0;
      if (!matches.length) choice.add(new Option(api.tr('无匹配天赋'), ''));
    }

    function renderSelection() {
      selected.innerHTML = [...draft].map(([i]) => {
        const name = api.safe(names.get(i));
        return `<li><label for="modBinderTagTier${i}">${name}</label>
          <select id="modBinderTagTier${i}" data-binder-tag-tier="${i}">${tierOptions}</select>
          <button type="button" data-binder-tag-remove="${i}" aria-label="${api.safe(api.tr('移除'))} ${name}">×</button></li>`;
      }).join('');
      for (const [i, tier] of draft) byId(`modBinderTagTier${i}`).value = tier;
      renderChoices();
    }

    search.addEventListener('input', renderChoices);
    selected.addEventListener('change', (event) => {
      const {binderTagTier} = event.target.dataset;
      if (binderTagTier !== undefined) {
        const {value} = event.target;
        draft.set(Number(binderTagTier), value === 'any' ? value : Number(value));
      }
    });
    panel.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button === add) {
        const i = Number(choice.value);
        draft.set(i, 'any');
        renderSelection();
        byId(`modBinderTagTier${i}`).focus();
      } else if (button.hasAttribute('data-binder-tag-remove')) {
        draft.delete(Number(button.dataset.binderTagRemove));
        renderSelection();
        search.focus();
      } else if (button.hasAttribute('data-binder-tag-clear')) {
        draft.clear();
        renderSelection();
      } else if (button.hasAttribute('data-binder-tag-cancel')) {
        api.closeDialog();
      } else if (button.hasAttribute('data-binder-tag-apply')) {
        binderTagFilters = draft;
        trigger.setAttribute('aria-pressed', String(draft.size > 0));
        modBinderPage = 0;
        api.closeDialog();
        if (isBinderModActive()) api.renderBinder();
        else byId(getNativeBinderFilter().favOnly ? 'favoritesTab' : 'allTab').click();
      }
    });
    renderSelection();
  }

  function renderBinderStats() {
    const panel = byId('modBinderStatsPanel');
    if (!panel) return;
    panel.hidden = !binderStatsOpen;
    if (!binderStatsOpen) return;

    const save = api.getSave();
    const histTotal = api.historicalById?.size || 2000;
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
    }

    const histPct = Math.min(100, Math.round((histIds.size / histTotal) * 1000) / 10);
    const rarityBadges = [];
    for (let t = 4; t >= 0; t--) {
      if (tierCounts[t] > 0 && api.RARITIES[t]) {
        const rk = api.RARITIES[t].key;
        rarityBadges.push(`<span class="rarity ${rk}">${rk} ×${tierCounts[t]}</span>`);
      }
    }

    const fmtYears = (months) => {
      if (months < 0) return '-';
      const yrs = Math.floor(months / 12);
      return yrs > 0 ? `${yrs}岁` : `${months}个月`;
    };
    const champSpecs = [
      { label: api.tr('评分王'), m: topScore, val: topScore ? `${topScore.displayName} · ${topScore.score}` : '-' },
      { label: api.tr('长寿王'), m: topLife, val: topLife ? `${topLife.displayName} · ${fmtYears(topLife.life)}` : '-' },
      { label: api.tr('智力王'), m: topInt, val: topInt ? `${topInt.displayName} · ${topInt.attrs[1]}` : '-' },
      { label: api.tr('体质王'), m: topCon, val: topCon ? `${topCon.displayName} · ${topCon.attrs[0]}` : '-' },
      { label: api.tr('幸运王'), m: topLuck, val: topLuck ? `${topLuck.displayName} · ${topLuck.attrs[5]}` : '-' },
    ].filter((c) => c.m);

    const champsHtml = champSpecs
      .map(
        (c) => `<button type="button" class="mod-stat-champ-btn" data-mod-stat-card="${api.safe(c.m.key)}">
          <span class="mod-stat-champ-label">${api.safe(c.label)}</span>
          <span class="mod-stat-champ-val">${api.safe(c.val)}</span>
        </button>`
      )
      .join('');

    panel.innerHTML = `
      <div class="mod-stats-block">
        <div class="mod-stats-head">
          <span>🏛 ${api.safe(api.tr('历史名人收集'))}</span>
          <span>${histIds.size} / ${histTotal} (${histPct}%)</span>
        </div>
        <div class="mod-stats-bar"><div class="mod-stats-fill" style="width:${histPct}%"></div></div>
      </div>
      <div class="mod-stats-block">
        <div class="mod-stats-head"><span>✨ ${api.safe(api.tr('稀有度分布'))}</span><span>${save.keys.length}</span></div>
        <div class="mod-stats-rarities">${rarityBadges.join('') || '<span>0</span>'}</div>
      </div>
      ${
        champsHtml
          ? `<div class="mod-stats-block">
              <div class="mod-stats-head"><span>🏆 ${api.safe(api.tr('卡库之最'))}</span></div>
              <div class="mod-stats-champs">${champsHtml}</div>
            </div>`
          : ''
      }
    `;
  }

  function localizeModBinderControls() {
    const searchInput = byId('modBinderSearch');
    if (searchInput) searchInput.placeholder = api.tr('搜索姓名、地区、职业、朝代或编号');
    const sortLabel = byId('modBinderSortWrap')?.querySelector('label');
    if (sortLabel) sortLabel.textContent = api.tr('图鉴排序');
    const sortSelect = byId('modBinderSort');
    if (sortSelect) {
      const sortAria = api.tr('图鉴排序');
      sortSelect.setAttribute('aria-label', sortAria);
      sortSelect.title = sortAria;
      sortSelect.querySelectorAll('optgroup[data-i18n]').forEach((g) => {
        g.label = api.tr(g.dataset.i18n);
      });
      sortSelect.querySelectorAll('option[data-i18n]').forEach((o) => {
        o.textContent = api.tr(o.dataset.i18n);
      });
    }
    const histSpan = byId('modBinderHistBtn')?.querySelector('span');
    if (histSpan) histSpan.textContent = api.tr('历史名人');
    const statsSpan = byId('modBinderStatsBtn')?.querySelector('span');
    if (statsSpan) statsSpan.textContent = api.tr('统计');
    if (binderStatsOpen) renderBinderStats();
  }

  if (binderView && tierFilter && binderList) {
    const bar = document.createElement('div');
    bar.className = 'mod-binder-bar';
    bar.innerHTML = `
      <div class="mod-binder-search-wrap">
        <svg class="mod-binder-search-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>
        <input type="search" class="mod-binder-search-input" id="modBinderSearch" placeholder="搜索姓名、地区、职业、朝代或编号" autocomplete="off">
        <button type="button" class="mod-binder-clear" id="modBinderClear" aria-label="清除" hidden>×</button>
      </div>
      <div class="mod-binder-sort-wrap" id="modBinderSortWrap">
        <label class="sr-only" for="modBinderSort">图鉴排序</label>
        <svg class="mod-binder-sort-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M2 4h12M2 8h9M2 12h6"/></svg>
        <select class="mod-binder-sort" id="modBinderSort" name="binderSort" aria-label="图鉴排序" title="排序方式">
          <optgroup label="常用排序" data-i18n="常用排序">
            <option value="recent" data-i18n="最新获得">最新获得</option>
            <option value="scoreDesc" data-i18n="综合评分">综合评分</option>
            <option value="birthAsc" data-i18n="出生早到晚">出生早到晚</option>
            <option value="birthDesc" data-i18n="出生晚到早">出生晚到早</option>
          </optgroup>
          <optgroup label="单项极值（从高到低）" data-i18n="单项极值（从高到低）">
            <option value="lifeDesc" data-i18n="寿命最长">寿命最长</option>
            <option value="attr0" data-i18n="体质">体质</option>
            <option value="attr1" data-i18n="智力">智力</option>
            <option value="attr2" data-i18n="幸福">幸福</option>
            <option value="attr3" data-i18n="名气">名气</option>
            <option value="attr4" data-i18n="相貌">相貌</option>
            <option value="attr5" data-i18n="运气">运气</option>
          </optgroup>
        </select>
        <svg class="mod-binder-sort-chevron" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 4.5 3 3 3-3"/></svg>
      </div>
      <div class="mod-binder-tools">
        <button type="button" class="mod-binder-pill" id="modBinderTagsBtn" aria-haspopup="dialog" aria-pressed="false">天赋筛选</button>
        <button type="button" class="mod-binder-pill" id="modBinderHistBtn" aria-pressed="false">🏛 <span>历史名人</span></button>
        <button type="button" class="mod-binder-pill" id="modBinderStatsBtn" aria-pressed="false">📊 <span>统计</span></button>
      </div>
      <p class="mod-binder-hit-tip" id="modBinderHitTip" hidden></p>
    `;
    const statsPanel = document.createElement('div');
    statsPanel.className = 'mod-binder-stats';
    statsPanel.id = 'modBinderStatsPanel';
    statsPanel.hidden = true;
    tierFilter.insertAdjacentElement('afterend', bar);
    bar.insertAdjacentElement('afterend', statsPanel);

    const searchInput = byId('modBinderSearch');
    const clearBtn = byId('modBinderClear');
    const sortWrap = byId('modBinderSortWrap');
    const sortSelect = byId('modBinderSort');
    const histBtn = byId('modBinderHistBtn');
    const statsBtn = byId('modBinderStatsBtn');
    const tagsBtn = byId('modBinderTagsBtn');

    tagsBtn.addEventListener('click', () => openBinderTagFilters(tagsBtn));
    histBtn?.addEventListener('click', () => {
      binderHistOnly = !binderHistOnly;
      histBtn.setAttribute('aria-pressed', String(binderHistOnly));
      api.binderSound('tick');
      modBinderPage = 0;
      api.renderBinder();
    });
    statsBtn?.addEventListener('click', () => {
      binderStatsOpen = !binderStatsOpen;
      statsBtn.setAttribute('aria-pressed', String(binderStatsOpen));
      api.binderSound('nav');
      renderBinderStats();
    });
    statsPanel.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mod-stat-card]');
      if (!btn) return;
      const key = btn.dataset.modStatCard;
      const p = key ? api.loadCollectedPerson(key) : null;
      if (p) {
        api.renderPerson(p, 'binder', false);
        api.binderSound('flip');
      }
    });

    localizeModBinderControls();

    searchInput.addEventListener('input', () => {
      binderQuery = searchInput.value;
      clearBtn.hidden = !binderQuery;
      modBinderPage = 0;
      api.renderBinder();
    });
    clearBtn.addEventListener('click', () => {
      binderQuery = '';
      searchInput.value = '';
      clearBtn.hidden = true;
      modBinderPage = 0;
      api.renderBinder();
      searchInput.focus();
    });
    sortSelect.addEventListener('change', () => {
      binderSort = sortSelect.value;
      const isSorted = binderSort !== 'recent';
      sortSelect.toggleAttribute('data-sorted', isSorted);
      sortWrap?.classList.toggle('sorted', isSorted);
      modBinderPage = 0;
      api.renderBinder();
    });

    window.__renderBinderMod = renderModBinder;
    byId('binderButton')?.addEventListener('click', () => {
      if (binderStatsOpen) requestAnimationFrame(renderBinderStats);
    });
    binderPager?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mod-binder-page]');
      if (!btn || btn.disabled) return;
      e.preventDefault();
      e.stopPropagation();
      modBinderPage += Number(btn.dataset.modBinderPage);
      api.binderSound('flip');
      api.renderBinder();
      binderView.scrollTop = 0;
    });
  }

  // =========================================================
  // 5. 统一弹窗事件委托（全部卡包 / 连开多包 / 本地存档管理）
  // =========================================================
  const dialog = byId('dialog');
  if (dialog) {
    dialog.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target?.id === 'modBatchCountInput') {
        e.preventDefault();
        const count = Number(e.target.value || 1);
        runBatchOpen(count);
      }
    });

    dialog.addEventListener('close', () => {
      if (dialog.open) return;
      batchCanvasObserver?.disconnect();
      batchCanvasObserver = null;
      packCoverObserver?.disconnect();
      packCoverObserver = null;
      allOpenPlan = null;
      allOpenConfirmClick = null;
    });
    dialog.addEventListener('click', (e) => {
      if (!allOpenConfirmClick || e.detail === 0) return;
      const { bounds, grid, until } = allOpenConfirmClick;
      if (!grid.contains(e.target) || e.timeStamp > until || e.clientX < bounds.left || e.clientX > bounds.right ||
          e.clientY < bounds.top || e.clientY > bounds.bottom) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    dialog.addEventListener('change', (e) => {
      if (!e.target.matches('.mod-batch-pack-row input')) return;
      const foil = e.target.closest('.mod-batch-pack-row').querySelector('.mod-pack-foil');
      foil.classList.toggle('touch-shine', e.target.checked && matchMedia('(hover: none)').matches);
      updateBatchPicker();
    });
    dialog.addEventListener('click', async (e) => {
      const filter = e.target.closest('[data-mod-pack-shelf]:enabled');
      if (filter) {
        batchPackShelf = filter.dataset.modPackShelf;
        byId('modBatchPackList').scrollTop = 0;
        updateBatchPicker();
        return;
      }
      const selection = e.target.closest('[data-mod-pick-packs]:enabled');
      if (selection) {
        updateBatchPicker(selection.dataset.modPickPacks);
        return;
      }
      if (e.target.closest('[data-mod-review-packs]')) {
        openAllConfirmation();
        return;
      }
      if (e.target.closest('[data-mod-open-all-back]')) {
        openBatchPackPicker(allOpenSelection, '', batchPackShelf);
        return;
      }
      const confirmOpenAll = e.target.closest('[data-mod-confirm-open-all]');
      if (confirmOpenAll) {
        runOpenAll(confirmOpenAll, e);
        return;
      }
      // 选包
      const packBtn = e.target.closest('[data-mod-select-pack]');
      if (packBtn) {
        const key = packBtn.dataset.modSelectPack;
        api.sfx('flip');
        api.selectPack(key);
        api.closeDialog();
        updateTrayControls();
        updateMultiOpenButton();
        return;
      }

      // 连开执行
      const batchBtn = e.target.closest('[data-mod-batch]');
      if (batchBtn) {
        const mode = batchBtn.dataset.modBatch;
        const input = mode === 'custom' ? byId('modBatchCountInput') : null;
        if (input && !input.reportValidity()) return;
        const count = input ? Number(input.value || 1) : Number(mode);
        runBatchOpen(count);
        return;
      }

      // 切换连开结果「只看新卡」
      if (e.target.closest('[data-mod-batch-only-new]') && window.__lastBatchSummaryObj) {
        api.sfx('tick');
        renderBatchResultDialog(window.__lastBatchSummaryObj, !batchOnlyNew);
        return;
      }

      // 关闭按钮
      if (e.target.closest('[data-mod-close-dialog]')) {
        batchPreviewState = null;
        api.closeDialog();
        return;
      }

      // 从连开/开包结果点开单张卡片 -> 进入档位 A 检视态（支持上一张/下一张与返回结果原位）
      const cardBtn = e.target.closest('[data-mod-open-batch-card]');
      if (cardBtn) {
        const idx = Number(cardBtn.dataset.modOpenBatchCard);
        const person = lastBatchCards[idx];
        if (person && window.__lastBatchSummaryObj) {
          const displayList = lastBatchDisplayIndices.length
            ? lastBatchDisplayIndices.slice()
            : lastBatchCards.map((_, i) => i);
          const pos = Math.max(0, displayList.indexOf(idx));
          batchPreviewState = {
            summaryObj: window.__lastBatchSummaryObj,
            onlyNew: batchOnlyNew,
            displayIndices: displayList,
            pos,
            dialogScrollTop: dialog.scrollTop,
            renderedCount: byId('modSummaryGrid').childElementCount,
          };
          api.sfx('flip');
          api.closeDialog();
          openBatchPreviewAt(pos);
        }
        return;
      }

      // 本地存档面板按钮
      const saveBtn = e.target.closest('[data-mod-save]');
      if (saveBtn) {
        const action = saveBtn.dataset.modSave;
        const msgEl = byId('modSaveMsg');
        const setMsg = (txt, isErr = false) => {
          if (!msgEl) return;
          msgEl.textContent = txt;
          msgEl.classList.toggle('err', isErr);
        };

        try {
          if (action === 'backup') {
            sync?.downloadBackup?.();
            setMsg('已触发存档备份下载');
          } else if (action === 'exportJson') {
            const list = exportCardsJson();
            setMsg(`已导出 ${list.length} 张卡片（JSON）`);
          } else if (action === 'exportCsv') {
            const list = exportCardsCsv();
            setMsg(`已导出 ${list.length} 张卡片（CSV）`);
          } else if (action === 'importFile') {
            byId('modSaveFileInput')?.click();
          } else if (action === 'copyOfficialCmd') {
            if (window.CloudSync?.openMigrate) {
              window.CloudSync.openMigrate();
              return;
            }
            const cmd = "(()=>{const r=localStorage.getItem('human-archive-pixel-2');if(!r){alert('未找到存档，请在 https://100bcards.com/ 执行');return;}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([r],{type:'application/json'}));a.download='100bcards-official-save.json';a.click();navigator.clipboard?.writeText?.(r).catch(()=>{});console.log('已下载 100bcards-official-save.json 并尝试复制到剪贴板');})();";
            try {
              await navigator.clipboard.writeText(cmd);
              setMsg('已复制提取命令！在电脑浏览器打开 https://100bcards.com/ 按 F12 → Console 粘贴回车，会自动下载存档并复制进剪贴板，回来点「导入存档文件」或直接粘贴导入');
            } catch {
              const box = byId('modSavePasteInput');
              if (box) {
                box.value = cmd;
                box.focus();
                box.select();
              }
              setMsg('提取命令已填入下方文本框，请全选复制后到 100bcards.com 按 F12 → Console 粘贴回车');
            }
          } else if (action === 'copyReverseCmd') {
            if (window.CloudSync?.openReverseMigrate) {
              window.CloudSync.openReverseMigrate();
              return;
            }
            const raw = localStorage.getItem(api.STORE) || JSON.stringify(api.getSave());
            const lang = localStorage.getItem(api.LANG_KEY) || 'zh';
            const cmd =
              '(()=>{' +
              'var raw=' + JSON.stringify(raw) + ',lang=' + JSON.stringify(lang) + ';' +
              'var s=JSON.parse(raw),curRaw=localStorage.getItem("human-archive-pixel-2"),cInfo="空白进度";' +
              'try{if(curRaw){var c=JSON.parse(curRaw);cInfo=(c.level&&c.level.lv||1)+"级 · "+(c.draws||0)+"包 · "+(c.keys&&c.keys.length||0)+"张卡";}}catch(_){}' +
              'var nInfo=(s.level&&s.level.lv||1)+"级 · "+(s.draws||0)+"包 · "+(s.keys&&s.keys.length||0)+"张卡";' +
              'if(!confirm("即将把存档写回当前页面（"+location.hostname+"）：\\n当前官网："+cInfo+"\\n即将写回："+nInfo+"\\n\\n确定覆写吗？（原官网存档会自动备份）"))return;' +
              'if(curRaw)localStorage.setItem("human-archive-pixel-2-backup-before-restore",curRaw);' +
              'localStorage.setItem("human-archive-pixel-2",raw);' +
              'if(lang)localStorage.setItem("archive-lang",lang);' +
              'location.reload();})();';
            try {
              await navigator.clipboard.writeText(cmd);
              setMsg('已复制官网写回命令！在电脑浏览器打开 https://100bcards.com/ 按 F12 → Console 粘贴回车并点确定，即可把当前存档 100% 无损写回官网');
            } catch {
              const box = byId('modSavePasteInput');
              if (box) {
                box.value = cmd;
                box.focus();
                box.select();
              }
              setMsg('官网写回命令已填入下方文本框，请全选复制后到 100bcards.com 按 F12 → Console 粘贴回车');
            }
          } else if (action === 'importPaste') {
            previewSaveImport(byId('modSavePasteInput').value, saveBtn);
          } else if (action === 'openDir') {
            await sync.openDataDir();
            setMsg('已打开本地存档文件夹');
          } else if (action === 'bind') {
            const name = await sync.bindLocalFile();
            setMsg(`已绑定本地文件：${name}`);
          } else if (action === 'reset') {
            if (window.CloudSync?.openResetDialog) {
              window.CloudSync.openResetDialog();
              return;
            }
            const info = api.getSave();
            const lv = info?.level?.lv ?? 1;
            const cards = Array.isArray(info?.keys) ? info.keys.length : 0;
            api.openDialog(
              '确认重开新档（高危操作）',
              `<div class="mod-save-panel">
                <div class="mod-save-status" style="border-color:rgba(180,35,24,0.35);background:#fff4f2;color:#7a1c14">
                  <div><strong>⚠️ 即将清空当前进度并重新开始：</strong></div>
                  <div>当前进度：<strong>${lv} 级</strong> · ${info?.draws ?? 0} 包 · ${cards} 张卡</div>
                  <div>确认前会自动先下载一份 <code>.json</code> 备份文件到本机。</div>
                </div>
                <input type="text" class="mod-input" id="modLocalResetInput" placeholder="请输入「重开」两字解锁按钮" autocomplete="off">
                <div class="mod-save-actions">
                  <button type="button" class="mod-btn danger" id="modLocalResetBtn" data-mod-save="confirmReset" disabled>确认备份并重开新档</button>
                  <button type="button" class="mod-btn" data-mod-close-dialog="1">取消</button>
                </div>
                <p class="mod-save-msg" id="modSaveMsg" role="status"></p>
              </div>`
            );
            const inp = byId('modLocalResetInput');
            const btn = byId('modLocalResetBtn');
            inp?.addEventListener('input', () => {
              if (btn) btn.disabled = inp.value.trim() !== '重开';
            });
            inp?.focus();
          } else if (action === 'confirmReset') {
            if (byId('modLocalResetInput')?.value?.trim() !== '重开') {
              setMsg('请先准确输入「重开」两字再点击确认', true);
              return;
            }
            sync?.downloadBackup?.();
            setMsg('已导出备份，正在重置存档…');
            await sync.resetSave();
          }
        } catch (err) {
          setMsg(`操作失败：${err?.message || err}`, true);
        }
      }
    });

    dialog.addEventListener('change', async (e) => {
      const input = e.target;
      if (input?.id !== 'modSaveFileInput') return;
      const file = input.files?.[0];
      input.value = '';
      if (!file) return;
      const msgEl = byId('modSaveMsg');
      let raw;
      try {
        raw = await file.text();
      } catch {
        showImportError('无法读取这份存档文件。请重新选择文件，或从备份重新导出。', msgEl);
        return;
      }
      if (dialog.open && input.isConnected) {
        previewSaveImport(raw, dialog.querySelector('[data-mod-save="importFile"]'));
      }
    });
  }

  // 语言切换后刷新新增控件状态
  document.addEventListener('langchange', () => {
    requestAnimationFrame(() => {
      updateTrayControls();
      updateMultiOpenButton();
      localizeModBinderControls();
    });
  });

  // 初始刷新
  requestAnimationFrame(() => {
    updateTrayControls();
    updateMultiOpenButton();
  });

  // =========================================================
  // 6. 市场「一键全部领取」按钮（合并单次云同步）
  // =========================================================
  const marketBar = document.querySelector('#marketView .market-bar');
  const marketView = byId('marketView');
  let claimAllBtn = null;
  function updateClaimAllButton() {
    if (!claimAllBtn || typeof api.getMarketClaimableCount !== 'function') return;
    const count = api.getMarketClaimableCount();
    claimAllBtn.hidden = count < 1;
    if (count >= 1) {
      claimAllBtn.textContent = `✨ ${api.tr('一键全领')} (${count})`;
    }
  }
  if (marketBar && marketView && typeof api.claimAllMarket === 'function') {
    claimAllBtn = document.createElement('button');
    claimAllBtn.type = 'button';
    claimAllBtn.className = 'mod-market-claim-all';
    claimAllBtn.id = 'modClaimAllBtn';
    claimAllBtn.hidden = true;
    marketBar.appendChild(claimAllBtn);

    claimAllBtn.addEventListener('click', async () => {
      const res = await api.claimAllMarket();
      if (res?.claims > 0) {
        updateClaimAllButton();
        updateTrayControls();
        updateMultiOpenButton();
      }
    });

    byId('marketButton')?.addEventListener('click', () => {
      requestAnimationFrame(updateClaimAllButton);
    });
    marketView.addEventListener('click', () => {
      setTimeout(updateClaimAllButton, 60);
    });
    document.addEventListener('langchange', () => {
      requestAnimationFrame(updateClaimAllButton);
    });
    setInterval(() => {
      if (api.getScreen() === 'market') updateClaimAllButton();
    }, 1000);
  }

  // =========================================================
  // 7. 升级宝箱「秒开」（宝箱 >= 2 时跳过漫长飞包动画并汇总收获）
  // =========================================================
  const levelChestEl = byId('levelChest');
  let chestInstantBtn = null;
  function updateChestInstantBtn() {
    if (!chestInstantBtn || typeof api.getChestCount !== 'function') return;
    const n = api.getChestCount();
    chestInstantBtn.hidden = n < 2;
    if (n >= 2) {
      chestInstantBtn.textContent = `${api.tr('秒开')} ×${n}`;
    }
  }
  if (levelChestEl && typeof api.openAllChestsInstant === 'function') {
    chestInstantBtn = document.createElement('button');
    chestInstantBtn.type = 'button';
    chestInstantBtn.className = 'mod-chest-instant-btn';
    chestInstantBtn.id = 'modChestInstantBtn';
    chestInstantBtn.hidden = true;
    levelChestEl.insertAdjacentElement('afterend', chestInstantBtn);

    chestInstantBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const res = await api.openAllChestsInstant();
      if (!res || !res.opened) return;
      updateChestInstantBtn();
      updateTrayControls();
      updateMultiOpenButton();
      const shelfRank = { gold: 3, purple: 2, blue: 1, normal: 0 };
      const entries = Object.entries(res.packs).sort((a, b) => {
        const sa = shelfRank[api.packKind(a[0]).shelf || 'normal'] ?? 0;
        const sb = shelfRank[api.packKind(b[0]).shelf || 'normal'] ?? 0;
        return sb - sa || b[1] - a[1];
      });
      const itemsHtml = entries
        .map(([key, cnt]) => {
          const kind = api.packKind(key);
          const cards = api.packCards(key);
          return `<div class="mod-snap-row">
            <div class="mod-snap-meta"><strong>${api.safe(kind.name)}</strong><span class="mod-snap-time">${cards} 张/包</span></div>
            <span class="mod-pack-item-count">×${cnt}</span>
          </div>`;
        })
        .join('');
      api.openDialog(
        '宝箱收获',
        `<div class="mod-save-panel">
          <div class="mod-save-status">已一次性开启 <strong>${res.opened}</strong> 个升级宝箱，全部卡包已收入底部卡包栏：</div>
          <div class="mod-snap-list">${itemsHtml}</div>
          <div style="display:flex;justify-content:flex-end"><button type="button" class="mod-btn primary" data-mod-close-dialog="1">关闭</button></div>
        </div>`
      );
    });

    new MutationObserver(() => updateChestInstantBtn()).observe(levelChestEl, {
      attributes: true,
      childList: true,
      subtree: true,
      characterData: true,
    });
    document.addEventListener('langchange', () => requestAnimationFrame(updateChestInstantBtn));
    requestAnimationFrame(updateChestInstantBtn);
  }

  // =========================================================
  // 8. 桌面端左右空白区域滚轮转发：在图鉴/市场/奖杯页，鼠标在居中 520px 外侧滚动也能顺滑上下翻页
  // =========================================================
  const mainScroller = document.querySelector('#frame > main');
  if (mainScroller) {
    window.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (byId('dialog')?.open) return;
      const lvDlg = byId('levelDialog');
      if (lvDlg && !lvDlg.hidden) return;
      if (e.target?.closest?.('#frame > main, #tray, .tray-shell, dialog, .level-dialog')) return;
      if (mainScroller.scrollHeight <= mainScroller.clientHeight + 1) return;
      if (Math.abs(e.deltaY) < 0.5) return;
      let dy = e.deltaY;
      if (e.deltaMode === 1) dy *= 24;
      else if (e.deltaMode === 2) dy *= mainScroller.clientHeight;
      mainScroller.scrollTop += dy;
      e.preventDefault();
    }, { passive: false });
  }

  console.info(
    `[Mods] 本地增强插件就绪 | 已收集 ${api.getSave().keys.length} 张卡，累计开包 ${api.getSave().draws} 次`
  );
})();
