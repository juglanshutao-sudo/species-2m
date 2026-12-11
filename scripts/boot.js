/* 《两百万分之一》静态模块化启动器：先拉取物种数据，再严格按依赖顺序加载游戏脚本 */
(() => {
  const ver = document.querySelector('meta[name="bc100-build"]')?.content || 'dev';
  const qs = ver ? `?v=${encodeURIComponent(ver)}` : '';

  const loader = document.createElement('div');
  loader.id = 'speciesLoader';
  loader.className = 'species-loader';
  loader.innerHTML = `
    <div class="species-loader-card" role="status" aria-live="polite">
      <div class="species-loader-orb" aria-hidden="true"></div>
      <div class="species-loader-title">两百万分之一</div>
      <div class="species-loader-sub" id="speciesLoaderText">正在加载地球全动物科普图鉴…</div>
    </div>
  `;
  document.body.appendChild(loader);

  const setStatus = (msg, isError = false) => {
    const el = document.getElementById('speciesLoaderText');
    if (el) {
      el.textContent = msg;
      if (isError) el.classList.add('err');
    }
  };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src + qs;
      s.async = false;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error(`脚本加载失败: ${src}`));
      document.body.appendChild(s);
    });
  }

  async function bootstrap() {
    try {
      const res = await fetch(`./species-data.json${qs}`, { cache: 'no-cache' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const list = await res.json();
      if (!Array.isArray(list) || !list.length) throw new Error('物种数据为空');
      window.__SPECIES_DATA__ = list;

      setStatus(`已载入 ${list.length.toLocaleString('zh-CN')} 种真实动物，正在初始化…`);
      await loadScript('./data-historical-stub.js');
      await loadScript('./game.js');
      await loadScript('./mods.js');
      await loadScript('./species-runtime.js');

      loader.classList.add('out');
      setTimeout(() => loader.remove(), 360);
    } catch (err) {
      console.error('[Species Boot]', err);
      const isFileProto = location.protocol === 'file:';
      setStatus(
        isFileProto
          ? '检测到 file:// 本地直接打开，浏览器限制了 fetch。请在 dist 目录运行 python -m http.server 后访问，或使用单文件版。'
          : `图鉴数据加载失败（${err?.message || '网络异常'}），请刷新页面重试。`,
        true
      );
    }
  }

  bootstrap();
})();
