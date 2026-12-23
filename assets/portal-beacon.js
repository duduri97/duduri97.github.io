(function () {
  const ENDPOINT = 'https://portfolio-demo-analytics.duduri97-portfolio.workers.dev/event';
  const SOURCES = new Set([
    'github', 'notion', 'blog', 'portfolio', 'geeknews',
    'google', 'naver', 'reddit', 'devto', 'okky',
    'remember', 'wanted', 'linkedin', 'jumpit', 'jobkorea', 'saramin', 'jobplanet', 'rallit',
    'pdf', 'world',
  ]);
  const ACTIVITY_WINDOW = 30000;
  const INTERVAL = 15000;

  function detectSiteAndEntry(pathname) {
    if (pathname.includes('/tools/crs-converter')) return { site: 'tools', entry: 'crs' };
    if (pathname.includes('/tools/wkt-geojson')) return { site: 'tools', entry: 'wkt' };
    if (pathname.includes('/tools/explain-analyzer')) return { site: 'tools', entry: 'explain' };
    if (pathname.includes('/tools/hikaricp-calculator')) return { site: 'tools', entry: 'hikaricp' };
    if (pathname.includes('/tools/geojson-qa')) return { site: 'tools', entry: 'geojson-qa' };
    if (pathname.includes('/tools/crypto-blind-index')) return { site: 'tools', entry: 'crypto' };
    if (pathname.startsWith('/world/')) return { site: 'world', entry: 'default' };
    if (pathname.startsWith('/spatial-map-viewer/')) return { site: 'map', entry: 'default' };
    return { site: 'portal', entry: 'default' };
  }

  // === 1. Dwell & Action HUD ===
  let activeSec = 0;
  let actionCnt = 0;
  const dwellEl = document.getElementById('dwellBadge');
  const converter = location.pathname === '/tools/crs-converter/';
  const showTime = converter || location.pathname === '/';
  const isEn = document.documentElement.lang === 'en';
  function updateDwellHud() {
    if (!dwellEl) return;
    if (showTime) {
      dwellEl.textContent = '화면 표시 ' + activeSec + '초 · 클릭 ' + actionCnt + ' · Ctrl+K';
      return;
    }
    dwellEl.textContent = isEn
      ? `Active ${activeSec}s · Actions ${actionCnt} · Ctrl+K`
      : `세션 활성 ${activeSec}s · 동작 ${actionCnt} · Ctrl+K`;
  }
  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest && e.target.closest('button, a')) {
      actionCnt += 1;
      updateDwellHud();
    }
  });
  setInterval(() => {
    if (document.visibilityState === 'visible') {
      activeSec += 1;
      updateDwellHud();
    }
  }, 1000);

  // === 2. Cookieless Cloudflare Analytics Beacon ===
  function detectSource(url, referrer) {
    const marked = url.searchParams.get('from');
    if (marked && SOURCES.has(marked)) return marked;
    if (!referrer) return 'direct';
    try {
      const host = new URL(referrer).hostname;
      if (host === 'github.com' || host === 'www.github.com') return 'github';
      if (host === 'notion.so' || host.endsWith('.notion.so') || host.endsWith('.notion.site') || host === 'app.notion.com') return 'notion';
      if (host === 'dudurian.tistory.com') return 'blog';
      if (host === 'news.hada.io') return 'geeknews';
      if (host === 'duduri97.github.io') return 'portfolio';
      if (host === 'google.com' || host.endsWith('.google.com') || host.endsWith('.google.co.kr')) return 'google';
      if (host === 'naver.com' || host.endsWith('.naver.com')) return 'naver';
      if (host === 'reddit.com' || host.endsWith('.reddit.com')) return 'reddit';
      if (host === 'dev.to') return 'devto';
      if (host === 'okky.kr' || host.endsWith('.okky.kr')) return 'okky';
      if (host.includes('rememberapp.co.kr')) return 'remember';
      if (host.includes('wanted.co.kr')) return 'wanted';
      if (host.includes('linkedin.com') || host === 'lnkd.in') return 'linkedin';
      if (host.includes('jumpit.')) return 'jumpit';
      if (host.includes('jobkorea.co.kr')) return 'jobkorea';
      if (host.includes('saramin.co.kr')) return 'saramin';
      if (host.includes('jobplanet.co.kr')) return 'jobplanet';
      if (host.includes('rallit.com')) return 'rallit';
    } catch {
      return 'other';
    }
    return 'other';
  }

  let send = null;
  let firstActionSent = false;
  let copySent = false;

  const url = new URL(window.location.href);
  const mode = url.searchParams.get('analytics');
  const dnt = navigator.doNotTrack === '1' || navigator.globalPrivacyControl === true;
  // The owner opens any page once with ?analytics=off; this browser then stays out of the counts until ?analytics=on.
  let optedOut = mode === 'off';
  try {
    if (mode === 'off') localStorage.setItem('portfolio-analytics-opt-out', '1');
    if (mode === 'on') localStorage.removeItem('portfolio-analytics-opt-out');
    optedOut = optedOut || (mode !== 'test' && localStorage.getItem('portfolio-analytics-opt-out') === '1');
  } catch {
    /* storage blocked: only the URL switch applies */
  }

  if (window.location.origin === 'https://duduri97.github.io' && !optedOut && !dnt) {
    const { site, entry } = detectSiteAndEntry(url.pathname);
    const source = detectSource(url, document.referrer);
    const environment = mode === 'test' ? 'test' : 'production';
    let openSent = false;
    let foreground = false;
    let lastInput = -Infinity;
    let checkedAt = performance.now();
    let activeTime = 0;
    let emitted = 0;

    send = (event, scenario = 'none') => {
      try {
        fetch(ENDPOINT, {
          method: 'POST',
          body: JSON.stringify({
            site,
            event,
            source,
            environment,
            entry,
            scenario,
          }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          keepalive: true,
        }).catch(() => {});
      } catch {
        /* ignore */
      }
    };

    function checkpoint(now) {
      if (foreground) {
        activeTime += Math.max(0, Math.min(now, lastInput + ACTIVITY_WINDOW) - checkedAt);
      }
      checkedAt = now;
      const intervals = Math.floor(activeTime / INTERVAL);
      while (emitted < intervals) {
        emitted += 1;
        send('active_15s');
        if (emitted === 2) send('active_30s');
      }
    }

    function show() {
      if (foreground || document.visibilityState !== 'visible') return;
      foreground = true;
      checkedAt = performance.now();
      if (!openSent) {
        openSent = true;
        send('page_open');
      }
    }

    function hide() {
      checkpoint(performance.now());
      foreground = false;
      lastInput = -Infinity;
    }

    function onInput(ev) {
      if (!ev.isTrusted || !foreground || document.visibilityState !== 'visible') return;
      const now = performance.now();
      if (now - lastInput < 1000) return;
      checkpoint(now);
      lastInput = now;
    }

    ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((t) =>
      document.addEventListener(t, onInput, { capture: true, passive: true })
    );
    document.addEventListener('visibilitychange', () => (document.visibilityState === 'visible' ? show() : hide()));
    window.addEventListener('pagehide', hide);
    window.addEventListener('pageshow', show);
    setInterval(() => checkpoint(performance.now()), 5000);
    show();
  }

  const outcomes = new Set();
  window.portalBeacon = {
    trackConversion(event) {
      if (!converter || !send || document.visibilityState !== 'visible') return;
      if (!['crs_result_copied', 'crs_csv_download', 'share_link_copied'].includes(event)) return;
      this.trackAction();
      if (!outcomes.has(event)) {
        outcomes.add(event);
        send(event);
      }
      if (event !== 'share_link_copied' && !outcomes.has('crs_completed')) {
        outcomes.add('crs_completed');
        send('crs_completed');
      }
    },
    trackAction() {
      if (send && !firstActionSent && document.visibilityState === 'visible') {
        firstActionSent = true;
        send('first_action');
      }
    },
    trackCopy() {
      if (send && !copySent && document.visibilityState === 'visible') {
        copySent = true;
        send('qa_crs_result_copied');
      }
    },
    /** The world: which building or story, counted once per page. */
    trackWorld(event, item) {
      if (!send || !location.pathname.startsWith('/world/') || document.visibilityState !== 'visible') return;
      const key = `${event}:${item}`;
      if (outcomes.has(key)) return;
      outcomes.add(key);
      send(event, item);
    },
    openCommandPalette() {
      openPalette();
    },
  };

  // === 3. Global Ctrl+K / Cmd+K Quick Command Palette (IT-Tools inspired) ===
  const ITEMS = [
    { icon: '🏠', title: '홈 (duduri97)', keys: 'home portal 포털 홈 duduri97', href: '/' },
    { icon: '🌏', title: '포트폴리오 월드 (걸어서 둘러보기)', keys: 'world portfolio walk 3d three 월드 섬 걷기 게임', href: '/world/?from=portfolio' },
    { icon: '🗺️', title: '2D·3D 지도 뷰어 (OpenLayers · CesiumJS)', keys: 'spatial-map-viewer map viewer cesium openlayers 2d 3d 지도 뷰어', href: '/spatial-map-viewer/?from=portfolio' },
    { icon: '🧭', title: '한국 좌표계 변환기 (EPSG:5179 · 5186 ↔ WGS84)', keys: 'crs epsg 5179 5186 4326 3857 좌표 변환 csv', href: '/tools/crs-converter/' },
    { icon: '📐', title: 'WKT ↔ GeoJSON 변환기 & PostGIS 미리보기', keys: 'wkt geojson polygon postgis st_geomfromtext 도형', href: '/tools/wkt-geojson/' },
    { icon: '📈', title: 'PostgreSQL EXPLAIN ANALYZE 실행계획 진단기', keys: 'postgres explain analyze sql seq scan index brin 튜닝', href: '/tools/explain-analyzer/' },
    { icon: '⚙️', title: 'HikariCP × PgBouncer 커넥션 풀 계산기', keys: 'hikaricp pgbouncer pool spring boot max_connections', href: '/tools/hikaricp-calculator/' },
    { icon: '📊', title: 'GeoJSON · CSV 공간 데이터 100점 품질 검사기', keys: 'geojson csv qa quality profiler 100점 품질', href: '/tools/geojson-qa/' },
    { icon: '🔐', title: 'AES-256-GCM + HMAC Blind Index 시뮬레이터', keys: 'aes gcm hmac blind index crypto 암호화 pii', href: '/tools/crypto-blind-index/' },
    { icon: '🚪', title: '실내 대피 경로 (위험 구역 회피 · 유도등)', keys: 'indoor-evacuation-router evacuation route dijkstra postgis threejs 대피 경로 유도등 전광판', href: '/indoor-evacuation-router/?from=portfolio' },
    { icon: '🗺️', title: '공간데이터 QA 콘솔 (PostGIS ST_MakeValid)', keys: 'spatial-data-qa postgis st_makevalid buffer map', href: '/spatial-data-qa/?from=portfolio' },
    { icon: '🌐', title: '2D·3D 디지털 트윈 (지하관로 · BFS 밸브 차단)', keys: 'realtime-3d-twin 3d threejs openlayers valve subsurface', href: '/realtime-3d-twin/?from=portfolio#preset=subsurface' },
    { icon: '🇺🇸', title: 'English: Korean CRS Converter (EPSG:5179 / 5186)', keys: 'en english crs epsg 5179 5186 wgs84', href: '/en/tools/crs-converter/' },
    { icon: '🇺🇸', title: 'English: WKT ↔ GeoJSON & PostGIS Viewer', keys: 'en english wkt geojson postgis', href: '/en/tools/wkt-geojson/' },
    { icon: '🇺🇸', title: 'English: PostgreSQL EXPLAIN ANALYZE Visualizer', keys: 'en english postgres explain analyze tuning', href: '/en/tools/explain-analyzer/' },
    { icon: '🇺🇸', title: 'English: HikariCP × PgBouncer Pool Calculator', keys: 'en english hikaricp pgbouncer pool calculator', href: '/en/tools/hikaricp-calculator/' },
  ];

  let dialogEl = null;
  let inputEl = null;
  let listEl = null;

  function ensurePalette() {
    if (dialogEl) return;
    const style = document.createElement('style');
    style.textContent = `
      dialog.cmdk-modal { padding: 0; border: 1px solid rgba(56,189,248,.45); border-radius: 14px; background: #0b1326; color: #f1f5f9; width: min(580px, 92vw); box-shadow: 0 24px 60px rgba(0,0,0,.65); }
      dialog.cmdk-modal::backdrop { background: rgba(2,6,23,.72); backdrop-filter: blur(4px); }
      .cmdk-head { display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-bottom: 1px solid rgba(148,163,184,.22); }
      .cmdk-head input { flex: 1; background: transparent; border: 0; color: #f8fafc; font-size: 14px; outline: none; }
      .cmdk-kbd { font-size: 11px; padding: 2px 6px; border-radius: 5px; border: 1px solid rgba(148,163,184,.35); color: #94a3b8; font-family: ui-monospace, monospace; }
      .cmdk-list { list-style: none; margin: 0; padding: 8px; max-height: 360px; overflow-y: auto; }
      .cmdk-list a { display: flex; align-items: center; gap: 10px; padding: 9px 11px; border-radius: 9px; color: #e2e8f0; text-decoration: none; font-size: 13px; }
      .cmdk-list a:hover, .cmdk-list a:focus { background: rgba(14,165,233,.22); color: #fff; outline: none; }
    `;
    document.head.appendChild(style);

    dialogEl = document.createElement('dialog');
    dialogEl.className = 'cmdk-modal';
    dialogEl.innerHTML = `
      <div class="cmdk-head">
        <span>🔍</span>
        <input type="search" placeholder="${isEn ? 'Jump to any GIS / Backend tool (EPSG, WKT, EXPLAIN, HikariCP...)' : '도구 검색 (예: EPSG:5186, WKT, EXPLAIN, HikariCP, 3D, EN)...'}" />
        <span class="cmdk-kbd">ESC</span>
      </div>
      <ul class="cmdk-list"></ul>
    `;
    document.body.appendChild(dialogEl);
    inputEl = dialogEl.querySelector('input');
    listEl = dialogEl.querySelector('.cmdk-list');

    function render(q) {
      const term = (q || '').trim().toLowerCase();
      const filtered = ITEMS.filter((it) => !term || (it.title + ' ' + it.keys).toLowerCase().includes(term));
      listEl.innerHTML = filtered
        .map((it) => `<li><a href="${it.href}"><span>${it.icon}</span><span>${it.title}</span></a></li>`)
        .join('') || '<li style="padding:10px;color:#94a3b8;font-size:12.5px;">일치하는 도구가 없습니다.</li>';
    }
    inputEl.addEventListener('input', () => render(inputEl.value));
    dialogEl.addEventListener('click', (e) => { if (e.target === dialogEl) dialogEl.close(); });
    render('');
  }

  function openPalette() {
    ensurePalette();
    if (!dialogEl.open) {
      dialogEl.showModal();
      inputEl.value = '';
      inputEl.dispatchEvent(new Event('input'));
      inputEl.focus();
    }
  }

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openPalette();
    }
  });
  if (dwellEl) {
    dwellEl.style.cursor = 'pointer';
    dwellEl.title = 'Click or press Ctrl+K to open Quick Command Palette';
    dwellEl.addEventListener('click', openPalette);
  }
})();
