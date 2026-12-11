(function () {
  const ENDPOINT = 'https://portfolio-demo-analytics.duduri97-portfolio.workers.dev/event';
  const SOURCES = new Set(['github', 'notion', 'blog', 'portfolio', 'geeknews']);
  const ACTIVITY_WINDOW = 30000;
  const INTERVAL = 15000;

  let activeSec = 0;
  let actionCnt = 0;
  const dwellEl = document.getElementById('dwellBadge');
  function updateDwellHud() {
    if (dwellEl) dwellEl.textContent = `세션 활성 ${activeSec}s · 동작 ${actionCnt}`;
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

  function detectSource(url, referrer) {
    const marked = url.searchParams.get('from');
    if (marked && SOURCES.has(marked)) return marked;
    if (!referrer) return 'direct';
    try {
      const host = new URL(referrer).hostname;
      if (host === 'github.com' || host === 'www.github.com') return 'github';
      if (host === 'notion.so' || host.endsWith('.notion.so') || host.endsWith('.notion.site')) return 'notion';
      if (host === 'dudurian.tistory.com') return 'blog';
      if (host === 'news.hada.io') return 'geeknews';
      if (host === 'duduri97.github.io') return 'portfolio';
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

  if (window.location.origin === 'https://duduri97.github.io' && mode !== 'off' && !dnt) {
    const source = detectSource(url, document.referrer);
    const environment = mode === 'test' ? 'test' : 'production';
    let openSent = false;
    let foreground = false;
    let lastInput = -Infinity;
    let checkedAt = performance.now();
    let activeTime = 0;
    let emitted = 0;

    send = (event) => {
      try {
        fetch(ENDPOINT, {
          method: 'POST',
          body: JSON.stringify({
            site: 'qa',
            event,
            source,
            environment,
            entry: 'default',
            scenario: 'none',
          }),
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          keepalive: true,
        }).catch(() => {});
      } catch {
        /* ignore analytics errors */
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

  window.portalBeacon = {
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
  };
})();
