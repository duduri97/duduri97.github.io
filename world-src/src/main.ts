import * as THREE from 'three';
import './styles.css';
import { LANDMARKS, SPAWN, buildIsland, heightAt, nearbyLandmark, routeTo, type Landmark, type LandmarkKey } from './island';
import { coastRadius } from './sampleData';
import { SCALE } from './island';
import { BoxIndex, createPlayer, inputVelocity, step, steerTo, type PlayerState } from './player';
import { buildScene, walker } from './scene';

declare global {
  interface Window {
    portalBeacon?: { trackAction(): void };
    __world?: {
      ready: boolean;
      player(): { x: number; z: number; y: number };
      nearby(): LandmarkKey | null;
      visited(): LandmarkKey[];
      go(key: LandmarkKey): void;
      warp(key: LandmarkKey): void;
    };
  }
}

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coarse = matchMedia('(pointer: coarse)').matches;
const lowPower = coarse || Math.min(innerWidth, innerHeight) < 600;

// Shared "other demos" menu: close on outside click / Escape.
const demoMenu = $<HTMLDetailsElement>('d-menu');
document.addEventListener('click', (e) => {
  if (demoMenu.open && !demoMenu.contains(e.target as Node)) demoMenu.open = false;
});

function webglAvailable(): boolean {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

if (!webglAvailable()) {
  $('intro').hidden = true;
  $('nogl').hidden = false;
} else {
  start();
}

function start(): void {
  const canvas = $<HTMLCanvasElement>('world');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.25 : 1.75));
  renderer.shadowMap.enabled = !lowPower;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const island = buildIsland();
  const world = buildScene(island, { anisotropy: Math.min(8, renderer.capabilities.getMaxAnisotropy()), lowPower });
  const { scene, ground, sun } = world;
  // Tree trunks block too, as small squares; the canopy does not.
  const trunks = island.trees.map((t) => ({ x: t.x, z: t.z, hx: 0.3 * t.scale, hz: 0.3 * t.scale }));
  const colliders = new BoxIndex([...island.buildings, ...LANDMARKS, ...trunks]);

  const camera = new THREE.PerspectiveCamera(55, 1, 0.3, 1800);
  const robot = walker();
  robot.traverse((o) => {
    if ((o as THREE.Mesh).isMesh) o.castShadow = true;
  });
  scene.add(robot);

  /* ------------------------------------------------------------ state */
  const at = new URLSearchParams(location.hash.slice(1)).get('at') as LandmarkKey | null;
  const startLm = LANDMARKS.find((l) => l.key === at);
  let player: PlayerState = createPlayer(...(startLm ? startLm.door : SPAWN));
  let yaw = 0;
  let pitch = 0.36;
  let dist = coarse ? 17 : 15;
  let target: [number, number] | null = null;
  /** Further waypoints after `target`, for auto-walking along the footpaths. */
  let route: [number, number][] = [];
  let autoRun = false;
  let stuckFor = 0;
  let runToggle = false;
  let jumpQueued = false;
  let current: Landmark | null = null;
  const keys = new Set<string>();
  const joy = { x: 0, y: 0 };
  const STORE = 'duduri97-world-visited';
  const visited = new Set<LandmarkKey>(
    (() => {
      try {
        return JSON.parse(localStorage.getItem(STORE) || '[]') as LandmarkKey[];
      } catch {
        return [];
      }
    })(),
  );
  let celebrated = visited.size >= LANDMARKS.length;

  /* ------------------------------------------------------------- HUD */
  const labels = LANDMARKS.map((l) => {
    const el = document.createElement('div');
    el.className = 'lm-label';
    el.innerHTML = `<b>${l.no}</b>${l.place} <small>${l.name}</small>`;
    $('labels').appendChild(el);
    return el;
  });

  function renderQuest(): void {
    $('quest-count').textContent = `${visited.size}/${LANDMARKS.length}`;
    $('quest-list').innerHTML = LANDMARKS.map(
      (l) =>
        `<li class="${visited.has(l.key) ? 'done' : ''}"><button type="button" data-go="${l.key}"><span class="n">${visited.has(l.key) ? '✓' : l.no}</span>${l.emoji} ${l.place}<span class="go">${visited.has(l.key) ? '봤어요' : '가기 →'}</span></button></li>`,
    ).join('');
    labels.forEach((el, i) => el.classList.toggle('done', visited.has(LANDMARKS[i].key)));
  }
  $('quest-list').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button[data-go]') as HTMLButtonElement | null;
    if (btn) goTo(btn.dataset.go as LandmarkKey);
  });
  $('quest').addEventListener('click', (e) => {
    if (innerWidth <= 760 && !(e.target as HTMLElement).closest('button')) $('quest').classList.toggle('open');
  });

  function goTo(key: LandmarkKey): void {
    const l = LANDMARKS.find((m) => m.key === key);
    if (!l) return;
    route = routeTo(player.x, player.z, key);
    target = route.shift() ?? null;
    autoRun = true;
    stuckFor = 0;
    canvas.focus();
  }

  function toast(text: string, ms = 3500): void {
    const t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout((t as HTMLElement & { _h?: number })._h);
    (t as HTMLElement & { _h?: number })._h = window.setTimeout(() => (t.hidden = true), ms);
  }

  function showCard(l: Landmark | null): void {
    const card = $('card');
    if (!l) {
      card.hidden = true;
      card.innerHTML = '';
      return;
    }
    const isDemo = l.href.includes('duduri97.github.io');
    card.innerHTML = `
      <div class="card-top"><span class="emoji" aria-hidden="true">${l.emoji}</span><div><span class="d-label">${l.no} · ${l.place}</span><h2>${l.name}</h2></div></div>
      <p>${l.line}</p>
      <span class="stat">${l.stat}</span>
      <div class="actions">
        <a class="btn-primary" href="${l.href}" target="_blank" rel="noreferrer" data-open>${isDemo ? '데모 열기 ↗' : '저장소 열기 ↗'}</a>
        ${isDemo ? `<a class="btn-ghost" href="https://github.com/duduri97/${l.repo}" target="_blank" rel="noreferrer">GitHub</a>` : ''}
      </div>
      ${coarse ? '' : '<span class="hint"><kbd>Enter</kbd> 로 열기 · 계속 걸으면 닫혀요</span>'}`;
    card.hidden = false;
    if (!visited.has(l.key)) {
      visited.add(l.key);
      try {
        localStorage.setItem(STORE, JSON.stringify([...visited]));
      } catch {
        /* private mode */
      }
      renderQuest();
      window.portalBeacon?.trackAction();
      if (!celebrated && visited.size >= LANDMARKS.length) {
        celebrated = true;
        toast('🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.', 5000);
      } else {
        toast(`${l.emoji} ${l.place} 발견! (${visited.size}/${LANDMARKS.length})`, 2200);
      }
    }
  }

  /* ----------------------------------------------------------- input */
  const KEYMAP: Record<string, string> = {
    KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'q', KeyE: 'e',
  };
  addEventListener('keydown', (e) => {
    if ($('intro').hidden === false) return;
    if ((e.target as HTMLElement).closest('input, textarea, summary, a, button') && e.code !== 'Escape') {
      if (e.code === 'Space' || e.code === 'Enter') return;
    }
    const k = KEYMAP[e.code];
    if (k) {
      keys.add(k);
      target = null;
      route = [];
      e.preventDefault();
    } else if (e.code === 'Space') {
      jumpQueued = true;
      e.preventDefault();
    } else if (e.code === 'KeyR' && !e.repeat) {
      runToggle = !runToggle;
      $('btn-run').setAttribute('aria-pressed', String(runToggle));
      toast(runToggle ? '🏃 달리기 켜짐' : '🚶 걷기', 1200);
    } else if (e.code === 'Enter' && current) {
      ($('card').querySelector('[data-open]') as HTMLAnchorElement | null)?.click();
    } else if (e.code === 'Escape') {
      demoMenu.open = false;
    }
    if (e.shiftKey) keys.add('shift');
  });
  addEventListener('keyup', (e) => {
    const k = KEYMAP[e.code];
    if (k) keys.delete(k);
    if (!e.shiftKey) keys.delete('shift');
  });
  addEventListener('blur', () => keys.clear());

  // Drag to turn the view; a short click on the ground walks there.
  const raycaster = new THREE.Raycaster();
  let drag: { id: number; x: number; y: number; moved: boolean } | null = null;
  canvas.addEventListener('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    canvas.classList.add('dragging');
    yaw -= dx * 0.006;
    pitch = Math.min(1.25, Math.max(0.08, pitch + dy * 0.004));
    drag.x = e.clientX;
    drag.y = e.clientY;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const wasClick = !drag.moved;
    drag = null;
    canvas.classList.remove('dragging');
    if (!wasClick) return;
    const r = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hit = raycaster.intersectObject(ground, false)[0];
    if (hit) {
      route = [];
      target = [hit.point.x, hit.point.z];
      autoRun = false;
      stuckFor = 0;
    }
  });
  canvas.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      dist = Math.min(40, Math.max(5, dist * (1 + Math.sign(e.deltaY) * 0.1)));
    },
    { passive: false },
  );

  // Touch joystick and buttons.
  if (coarse) {
    document.querySelector('.intro-keys')!.innerHTML = '<li>왼쪽 원으로 걷기</li><li>달리기·점프 버튼</li><li>끌어서 시점</li><li>지도 번호로 이동</li>';
    const pad = $('joy');
    const knob = $('joy-knob');
    let jid: number | null = null;
    const moveKnob = (e: PointerEvent) => {
      const r = pad.getBoundingClientRect();
      let x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
      let y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const len = Math.hypot(x, y);
      if (len > 1) {
        x /= len;
        y /= len;
      }
      joy.x = x;
      joy.y = -y;
      knob.style.transform = `translate(${x * 34}px, ${y * 34}px)`;
      target = null;
    };
    pad.addEventListener('pointerdown', (e) => {
      jid = e.pointerId;
      pad.setPointerCapture(e.pointerId);
      moveKnob(e);
    });
    pad.addEventListener('pointermove', (e) => e.pointerId === jid && moveKnob(e));
    const release = () => {
      jid = null;
      joy.x = joy.y = 0;
      knob.style.transform = '';
    };
    pad.addEventListener('pointerup', release);
    pad.addEventListener('pointercancel', release);
    $('btn-jump').addEventListener('click', () => (jumpQueued = true));
    $('btn-run').addEventListener('click', () => {
      runToggle = !runToggle;
      $('btn-run').setAttribute('aria-pressed', String(runToggle));
    });
  }

  /* --------------------------------------------------------- minimap */
  const mini = $<HTMLCanvasElement>('minimap');
  const mctx = mini.getContext('2d')!;
  const MAP_R = 170;
  const coast: [number, number][] = [];
  for (let i = 0; i < 120; i++) {
    const th = (i / 120) * Math.PI * 2;
    const r = coastRadius(th) / SCALE;
    coast.push([r * Math.cos(th), -r * Math.sin(th)]);
  }
  function drawMinimap(): void {
    const W = mini.width;
    const k = W / 2 / MAP_R;
    const sx = (x: number) => W / 2 + (x - player.x) * k;
    const sz = (z: number) => W / 2 + (z - player.z) * k;
    mctx.fillStyle = '#9ed8e6';
    mctx.fillRect(0, 0, W, W);
    mctx.beginPath();
    coast.forEach(([x, z], i) => (i ? mctx.lineTo(sx(x), sz(z)) : mctx.moveTo(sx(x), sz(z))));
    mctx.closePath();
    mctx.fillStyle = '#cfe7b5';
    mctx.fill();
    mctx.strokeStyle = '#ffffff';
    for (const r of island.roads) {
      mctx.lineWidth = Math.max(2, r.width * k);
      mctx.beginPath();
      if (r.horizontal) {
        mctx.moveTo(sx(r.from), sz(r.at));
        mctx.lineTo(sx(r.to), sz(r.at));
      } else {
        mctx.moveTo(sx(r.at), sz(r.from));
        mctx.lineTo(sx(r.at), sz(r.to));
      }
      mctx.stroke();
    }
    mctx.fillStyle = 'rgba(113, 113, 122, 0.35)';
    for (const b of island.buildings) {
      if (Math.abs(b.x - player.x) > MAP_R || Math.abs(b.z - player.z) > MAP_R) continue;
      mctx.fillRect(sx(b.x - b.hx), sz(b.z - b.hz), b.hx * 2 * k, b.hz * 2 * k);
    }
    if (target) {
      mctx.setLineDash([6, 6]);
      mctx.strokeStyle = '#4f46e5';
      mctx.lineWidth = 3;
      mctx.beginPath();
      mctx.moveTo(W / 2, W / 2);
      mctx.lineTo(sx(target[0]), sz(target[1]));
      mctx.stroke();
      mctx.setLineDash([]);
    }
    for (const l of LANDMARKS) {
      let px = sx(l.x);
      let pz = sz(l.z);
      const dx = px - W / 2;
      const dz = pz - W / 2;
      const d = Math.hypot(dx, dz);
      const lim = W / 2 - 22;
      if (d > lim) {
        px = W / 2 + (dx / d) * lim;
        pz = W / 2 + (dz / d) * lim;
      }
      mctx.beginPath();
      mctx.arc(px, pz, 17, 0, Math.PI * 2);
      mctx.fillStyle = visited.has(l.key) ? '#059669' : '#4f46e5';
      mctx.fill();
      mctx.lineWidth = 3;
      mctx.strokeStyle = '#ffffff';
      mctx.stroke();
      mctx.fillStyle = '#ffffff';
      mctx.font = 'bold 18px sans-serif';
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillText(String(l.no), px, pz + 1);
    }
    // Player arrow and view direction.
    mctx.save();
    mctx.translate(W / 2, W / 2);
    mctx.fillStyle = 'rgba(79, 70, 229, 0.16)';
    mctx.beginPath();
    mctx.moveTo(0, 0);
    mctx.arc(0, 0, 70, -Math.PI / 2 - yaw - 0.55, -Math.PI / 2 - yaw + 0.55);
    mctx.closePath();
    mctx.fill();
    mctx.rotate(-player.heading + Math.PI);
    mctx.beginPath();
    mctx.moveTo(0, -16);
    mctx.lineTo(11, 12);
    mctx.lineTo(0, 6);
    mctx.lineTo(-11, 12);
    mctx.closePath();
    mctx.fillStyle = '#18181b';
    mctx.fill();
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 3;
    mctx.stroke();
    mctx.restore();
  }
  mini.addEventListener('click', (e) => {
    const r = mini.getBoundingClientRect();
    const W = mini.width;
    const k = W / 2 / MAP_R;
    const mx = ((e.clientX - r.left) / r.width) * W;
    const mz = ((e.clientY - r.top) / r.height) * W;
    for (const l of LANDMARKS) {
      let px = W / 2 + (l.x - player.x) * k;
      let pz = W / 2 + (l.z - player.z) * k;
      const d = Math.hypot(px - W / 2, pz - W / 2);
      const lim = W / 2 - 22;
      if (d > lim) {
        px = W / 2 + ((px - W / 2) / d) * lim;
        pz = W / 2 + ((pz - W / 2) / d) * lim;
      }
      if (Math.hypot(mx - px, mz - pz) < 24) return goTo(l.key);
    }
    route = [];
    target = [player.x + (mx - W / 2) / k, player.z + (mz - W / 2) / k];
    autoRun = true;
    stuckFor = 0;
  });

  /* ----------------------------------------------------------- loop */
  function resize(): void {
    const r = canvas.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / Math.max(1, r.height);
    // Portrait screens see too little with a desktop lens.
    camera.fov = camera.aspect < 0.8 ? 70 : 55;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  let first = true;
  let miniClock = 0;
  const clock = new THREE.Clock();

  function placeCamera(dt: number): void {
    const cx = player.x + Math.sin(yaw) * Math.cos(pitch) * dist;
    const cz = player.z + Math.cos(yaw) * Math.cos(pitch) * dist;
    let cy = player.y + 1.7 + Math.sin(pitch) * dist;
    cy = Math.max(cy, heightAt(cx, cz) + 1.2);
    tmp.set(cx, cy, cz);
    const k = first || reduceMotion ? 1 : 1 - Math.exp(-dt * 10);
    camPos.lerp(tmp, k);
    look.lerp(tmp.set(player.x, player.y + 1.6, player.z), first ? 1 : 1 - Math.exp(-dt * 14));
    camera.position.copy(camPos);
    camera.lookAt(look);
    first = false;
  }

  function frame(): void {
    const dt = Math.min(0.05, clock.getDelta());
    const t = clock.elapsedTime;
    if (keys.has('q')) yaw += dt * 1.8;
    if (keys.has('e')) yaw -= dt * 1.8;
    const fwd = (keys.has('f') ? 1 : 0) - (keys.has('b') ? 1 : 0) + joy.y;
    const right = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + joy.x;
    const run = runToggle || keys.has('shift') || Math.hypot(joy.x, joy.y) > 0.95;
    let [vx, vz] = inputVelocity({ forward: fwd, right, run, jump: false, yaw });
    if (vx === 0 && vz === 0 && target) {
      const v = steerTo(player, target, run || autoRun);
      if (v) [vx, vz] = v;
      else target = route.shift() ?? null;
    }
    const before = [player.x, player.z];
    player = step(player, vx, vz, jumpQueued, dt, colliders);
    jumpQueued = false;
    if (target && Math.hypot(player.x - before[0], player.z - before[1]) < 0.01) {
      stuckFor += dt;
      if (stuckFor > 0.6) {
        target = null;
        route = [];
      }
    } else stuckFor = 0;

    const speed = Math.hypot(vx, vz) * (player.moving ? 1 : 0);
    robot.position.set(player.x, player.y, player.z);
    const turn = player.heading - robot.rotation.y;
    robot.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 12);
    robot.animate(t, speed, player.grounded);

    sun.position.set(player.x + 60, player.y + 110, player.z + 40);
    sun.target.position.set(player.x, player.y, player.z);
    if (!reduceMotion) for (const a of world.animated) a.update(t, dt);
    placeCamera(dt);

    const near = nearbyLandmark(player.x, player.z);
    if (near !== current) {
      current = near;
      showCard(near);
    }

    renderer.render(scene, camera);

    // Labels above landmarks.
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    LANDMARKS.forEach((l, i) => {
      tmp.set(l.x, heightAt(l.x, l.z) + (l.key === 'map' ? 23 : 13), l.z);
      const d = tmp.distanceTo(camera.position);
      tmp.project(camera);
      const show = tmp.z < 1 && d < 460 && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1;
      const el = labels[i];
      el.style.display = show ? '' : 'none';
      if (show) el.style.transform = `translate(${((tmp.x + 1) / 2) * w}px, ${((1 - tmp.y) / 2) * h}px) translate(-50%, -100%)`;
    });

    miniClock += dt;
    if (miniClock > 0.08) {
      miniClock = 0;
      drawMinimap();
    }
    requestAnimationFrame(frame);
  }

  window.__world = {
    ready: false,
    player: () => ({ x: player.x, z: player.z, y: player.y }),
    nearby: () => current?.key ?? null,
    visited: () => [...visited],
    go: goTo,
    warp: (key) => {
      const l = LANDMARKS.find((m) => m.key === key);
      if (!l) return;
      player = createPlayer(l.door[0], l.door[1]);
      target = null;
      route = [];
      yaw = Math.atan2(l.door[0] - l.x, l.door[1] - l.z);
    },
  };

  renderQuest();
  requestAnimationFrame(frame);
  const enter = $<HTMLButtonElement>('enter');
  enter.disabled = false;
  enter.textContent = '들어가기';
  enter.focus();
  enter.addEventListener('click', () => {
    $('intro').hidden = true;
    for (const id of ['quest', 'minimap-wrap']) $(id).hidden = false;
    if (coarse) $('touch').hidden = false;
    else $('help').hidden = false;
    canvas.focus();
    window.__world!.ready = true;
    window.portalBeacon?.trackAction();
  });
  if (startLm) enter.click();
}
