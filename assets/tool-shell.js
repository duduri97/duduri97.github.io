/*
 * Shared top bar for the tool pages: "duduri97 / tool name" on the left,
 * an "other tools" dropdown, language switch and GitHub on the right.
 * The old left menu and breadcrumb placeholders are removed so the tool fills the page.
 * Runs before portal-beacon.js; #dwellBadge is kept (hidden) so the beacon still finds it.
 */
(function () {
  'use strict';

  const script = document.currentScript;
  const ROOT = script ? script.src.replace(/assets\/tool-shell\.js.*$/, '') : '/';
  const PATH = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  const IS_EN = /\/en\/tools\//.test(PATH);
  const MODE = new URLSearchParams(location.search).get('analytics');

  const KO = {
    tools: '다른 도구',
    projects: '프로젝트',
    items: [
      { path: 'tools/crs-converter/', icon: '🧭', label: '좌표 변환기', en: 'en/tools/crs-converter/' },
      { path: 'tools/wkt-geojson/', icon: '📐', label: 'WKT ↔ GeoJSON', en: 'en/tools/wkt-geojson/' },
      { path: 'tools/geojson-qa/', icon: '✅', label: 'GeoJSON 품질 검사' },
      { path: 'tools/explain-analyzer/', icon: '📈', label: 'EXPLAIN 진단', en: 'en/tools/explain-analyzer/' },
      { path: 'tools/hikaricp-calculator/', icon: '⚙️', label: '커넥션 풀 계산기', en: 'en/tools/hikaricp-calculator/' },
      { path: 'tools/crypto-blind-index/', icon: '🔐', label: 'AES-256-GCM' },
    ],
  };
  const EN = {
    tools: 'Other tools',
    projects: 'Projects',
    items: [
      { path: 'en/tools/crs-converter/', icon: '🧭', label: 'Korean CRS Converter', ko: 'tools/crs-converter/' },
      { path: 'en/tools/wkt-geojson/', icon: '📐', label: 'WKT ↔ GeoJSON', ko: 'tools/wkt-geojson/' },
      { path: 'en/tools/explain-analyzer/', icon: '📈', label: 'EXPLAIN Visualizer', ko: 'tools/explain-analyzer/' },
      { path: 'en/tools/hikaricp-calculator/', icon: '⚙️', label: 'HikariCP Pool Calculator', ko: 'tools/hikaricp-calculator/' },
    ],
  };
  const T = IS_EN ? EN : KO;

  function url(href) {
    const abs = /^https?:/.test(href) ? href : ROOT + href;
    if ((MODE === 'test' || MODE === 'off') && abs.startsWith(ROOT)) {
      const u = new URL(abs);
      u.searchParams.set('analytics', MODE);
      return u.href;
    }
    return abs;
  }
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === false || v == null) return;
      if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach((c) => c && node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c));
    return node;
  }

  const current = T.items.find((it) => PATH === ROOT + it.path) || null;

  const nav = document.querySelector('.portal-gnb');
  if (nav) {
    const dwell = document.getElementById('dwellBadge');
    nav.textContent = '';
    nav.classList.add('shell-bar');

    const brand = el('div', { class: 'bar-left' }, [
      el('a', { class: 'bar-logo', href: url('') }, [el('i', { 'aria-hidden': 'true', text: 'd' }), 'duduri97']),
      current ? el('span', { class: 'bar-sep', 'aria-hidden': 'true', text: '/' }) : null,
      current ? el('strong', { class: 'bar-title', text: current.label }) : null,
    ]);

    const btn = el('button', { type: 'button', class: 'bar-btn', 'aria-expanded': 'false', 'aria-controls': 'bar-drop' }, [T.tools]);
    const drop = el('div', { class: 'bar-drop', id: 'bar-drop', hidden: true }, T.items.map((it) => {
      const here = it === current;
      return el('a', { href: url(it.path), class: here ? 'is-current' : false, 'aria-current': here ? 'page' : false }, [
        el('span', { 'aria-hidden': 'true', text: it.icon }), it.label,
      ]);
    }));
    const langTarget = IS_EN ? (current && current.ko) || '' : (current && current.en) || 'en/tools/crs-converter/';

    const right = el('div', { class: 'bar-right' }, [
      el('div', { class: 'bar-menu' }, [btn, drop]),
      el('a', { class: 'bar-link hide-sm', href: url('#projects') }, [T.projects]),
      el('a', { class: 'bar-link', href: url(langTarget), lang: IS_EN ? 'ko' : 'en', text: IS_EN ? '한국어' : 'EN' }),
      el('a', { class: 'bar-link hide-sm', href: 'https://github.com/duduri97', target: '_blank', rel: 'noreferrer', text: 'GitHub' }),
    ]);
    nav.appendChild(brand);
    nav.appendChild(right);
    if (dwell) {
      dwell.hidden = true;
      nav.appendChild(dwell);
    }

    function setOpen(open) {
      btn.setAttribute('aria-expanded', String(open));
      drop.hidden = !open;
    }
    btn.addEventListener('click', () => setOpen(btn.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', (e) => { if (!right.contains(e.target)) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { setOpen(false); btn.focus(); }
    });
  }

  // The tool fills the page: drop the old left menu and breadcrumb placeholders.
  document.querySelectorAll('.tool-lnb, .tool-crumb').forEach((n) => n.remove());
  document.querySelectorAll('.tool-layout').forEach((n) => n.classList.add('no-lnb'));
})();
