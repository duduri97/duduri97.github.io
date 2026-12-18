/*
 * Shared portal shell: grouped top menu with dropdowns + utility row on every page,
 * and a left tool menu (LNB) + breadcrumb on tool pages that provide the placeholders.
 * Runs synchronously before portal-beacon.js so #dwellBadge keeps working.
 */
(function () {
  'use strict';

  const script = document.currentScript;
  const ROOT = script ? script.src.replace(/assets\/tool-shell\.js.*$/, '') : '/';
  const PATH = location.href.split(/[?#]/)[0].replace(/index\.html$/, '');
  const IS_EN = /\/en\/tools\//.test(PATH);
  const MODE = new URLSearchParams(location.search).get('analytics');

  const KO = {
    home: '홈',
    brandSub: 'GIS · 백엔드 도구',
    menuLabel: '도구 메뉴',
    lnbHint: '도구 목록',
    util: [
      { href: '#cases', label: '실무 사례' },
      { href: 'https://dudurian.tistory.com/', label: '기술 블로그', ext: true },
      { href: 'https://github.com/duduri97', label: 'GitHub', ext: true },
    ],
    groups: [
      {
        id: 'geo', icon: '🧭', label: '좌표·공간분석', items: [
          { path: 'tools/crs-converter/', label: '좌표 변환기', desc: 'EPSG 4326·5179·5186·3857', en: 'en/tools/crs-converter/' },
          { path: 'tools/wkt-geojson/', label: 'WKT ↔ GeoJSON', desc: '지도에서 그리고 바로 변환', en: 'en/tools/wkt-geojson/' },
          { path: 'tools/geojson-qa/', label: 'GeoJSON·CSV 품질 검사', desc: '좌표 범위·결측·수식 주입 100점 진단' },
        ],
      },
      {
        id: 'db', icon: '📈', label: 'DB·성능', items: [
          { path: 'tools/explain-analyzer/', label: 'EXPLAIN 실행계획 진단', desc: '병목 노드와 튜닝 제안', en: 'en/tools/explain-analyzer/' },
          { path: 'tools/hikaricp-calculator/', label: 'HikariCP 풀 계산기', desc: '서비스별 풀 합계와 DB 한도', en: 'en/tools/hikaricp-calculator/' },
        ],
      },
      {
        id: 'sec', icon: '🔐', label: '보안·인증', items: [
          { path: 'tools/crypto-blind-index/', label: 'AES-256-GCM · Blind Index', desc: '암호화 저장과 검색용 해시' },
        ],
      },
      {
        id: 'demo', icon: '🌐', label: '라이브 데모', items: [
          { path: 'realtime-3d-twin/?from=portfolio#preset=subsurface', label: '2D·3D 디지털 트윈', desc: '지하관로 단면·밸브 차단·사고 리플레이' },
          { path: 'spatial-data-qa/?from=portfolio#crs-tools', label: '공간데이터 QA 콘솔', desc: 'PostGIS 위상 보정·버전 배포' },
        ],
      },
    ],
  };

  const EN = {
    home: 'Home',
    brandSub: 'GIS & Backend Tools',
    menuLabel: 'Tool menu',
    lnbHint: 'Tools',
    util: [
      { href: 'https://github.com/duduri97', label: 'GitHub', ext: true },
    ],
    groups: [
      {
        id: 'geo', icon: '🧭', label: 'Coordinates & GIS', items: [
          { path: 'en/tools/crs-converter/', label: 'Korean CRS Converter', desc: 'EPSG 4326 · 5179 · 5186 · 3857', ko: 'tools/crs-converter/' },
          { path: 'en/tools/wkt-geojson/', label: 'WKT ↔ GeoJSON', desc: 'Draw on a map and convert', ko: 'tools/wkt-geojson/' },
        ],
      },
      {
        id: 'db', icon: '📈', label: 'Database', items: [
          { path: 'en/tools/explain-analyzer/', label: 'EXPLAIN ANALYZE Visualizer', desc: 'Find the bottleneck node', ko: 'tools/explain-analyzer/' },
          { path: 'en/tools/hikaricp-calculator/', label: 'HikariCP Pool Calculator', desc: 'Pool totals vs. DB limits', ko: 'tools/hikaricp-calculator/' },
        ],
      },
      {
        id: 'demo', icon: '🌐', label: 'Live Demos', items: [
          { path: 'realtime-3d-twin/?from=portfolio#preset=subsurface', label: '2D/3D Digital Twin', desc: 'Subsurface section & replay' },
          { path: 'spatial-data-qa/?from=portfolio#crs-tools', label: 'Spatial Data QA Console', desc: 'PostGIS repair & publishing' },
        ],
      },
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
  function isCurrent(item) {
    return !/[?#]/.test(item.path) && PATH === ROOT + item.path;
  }
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === false || v == null) return;
      if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    (children || []).forEach((c) => c && node.appendChild(c));
    return node;
  }
  function itemLink(item, cls) {
    const current = isCurrent(item);
    return el('a', { class: cls + (current ? ' is-current' : ''), href: url(item.path), 'aria-current': current ? 'page' : false }, [
      el('span', { class: cls + '-label', text: item.label }),
      item.desc ? el('small', { text: item.desc }) : null,
    ]);
  }

  let currentGroup = null;
  let currentItem = null;
  T.groups.forEach((g) => g.items.forEach((it) => {
    if (isCurrent(it)) { currentGroup = g; currentItem = it; }
  }));

  // ---------- Top menu (GNB) ----------
  const nav = document.querySelector('.portal-gnb');
  if (nav) {
    const dwell = document.getElementById('dwellBadge');
    nav.textContent = '';
    nav.classList.add('shell-gnb');

    const langTarget = IS_EN
      ? (currentItem && currentItem.ko) || ''
      : (currentItem && currentItem.en) || 'en/tools/crs-converter/';
    const util = el('div', { class: 'gnb-util' }, T.util.map((u) => el('a', {
      href: url(u.href), target: u.ext ? '_blank' : false, rel: u.ext ? 'noreferrer' : false, text: u.label + (u.ext ? ' ↗' : ''),
    })).concat([
      el('a', { href: url(langTarget), lang: IS_EN ? 'ko' : 'en', text: IS_EN ? '한국어' : 'EN' }),
      dwell,
    ]));

    const menu = el('ul', { class: 'gnb-menu' });
    T.groups.forEach((g, i) => {
      const dropId = 'gnb-drop-' + g.id;
      const btn = el('button', {
        type: 'button', class: 'gnb-top' + (g === currentGroup ? ' is-current' : ''), 'aria-expanded': 'false', 'aria-controls': dropId,
      }, [el('span', { 'aria-hidden': 'true', text: g.icon + ' ' }), document.createTextNode(g.label)]);
      const drop = el('div', { class: 'gnb-drop', id: dropId, hidden: true }, g.items.map((it) => itemLink(it, 'gnb-item')));
      menu.appendChild(el('li', { class: 'gnb-li' }, [btn, drop]));
      if (i === 0) btn.dataset.first = '1';
    });

    const brand = el('a', { class: 'gnb-brand', href: url(IS_EN ? 'en/tools/crs-converter/' : '') }, [
      el('strong', { text: 'duduri97' }), el('small', { text: T.brandSub }),
    ]);
    nav.appendChild(util);
    nav.appendChild(el('div', { class: 'gnb-main' }, [brand, menu]));

    const tops = Array.from(menu.querySelectorAll('.gnb-top'));
    function closeAll(except) {
      tops.forEach((b) => {
        if (b === except) return;
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).hidden = true;
      });
    }
    tops.forEach((b) => b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') !== 'true';
      closeAll(b);
      b.setAttribute('aria-expanded', String(open));
      const drop = document.getElementById(b.getAttribute('aria-controls'));
      drop.hidden = !open;
      if (open) {
        const first = drop.querySelector('a');
        if (first && b.matches(':focus-visible')) first.focus();
      }
    }));
    document.addEventListener('click', (e) => { if (!menu.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const openBtn = tops.find((b) => b.getAttribute('aria-expanded') === 'true');
      if (openBtn) { closeAll(); openBtn.focus(); }
    });
  }

  // ---------- Left tool menu (LNB) + breadcrumb on tool pages ----------
  const lnb = document.querySelector('.tool-lnb');
  if (lnb) {
    const group = currentGroup || T.groups[0];
    const box = el('details', { class: 'lnb-box', open: true }, [
      el('summary', { class: 'lnb-title' }, [
        el('span', { class: 'lnb-icon', 'aria-hidden': 'true', text: group.icon }),
        el('span', { text: group.label }),
      ]),
    ]);
    const list = el('nav', { class: 'lnb-groups', 'aria-label': T.menuLabel });
    T.groups.forEach((g) => {
      const sec = el('details', { class: 'lnb-group', open: g === group ? true : false }, [
        el('summary', { text: g.label }),
        el('div', { class: 'lnb-items' }, g.items.map((it) => itemLink(it, 'lnb-item'))),
      ]);
      list.appendChild(sec);
    });
    box.appendChild(list);
    lnb.appendChild(box);
    if (window.matchMedia('(max-width: 960px)').matches) box.open = false;
  }

  const crumb = document.querySelector('.tool-crumb');
  if (crumb) {
    const parts = [el('a', { href: url(IS_EN ? 'en/tools/crs-converter/' : ''), text: T.home })];
    if (currentGroup) parts.push(el('span', { text: currentGroup.label }));
    if (currentItem) parts.push(el('strong', { 'aria-current': 'page', text: currentItem.label }));
    const ol = el('ol', {}, parts.map((p) => el('li', {}, [p])));
    crumb.appendChild(ol);
  }
})();
