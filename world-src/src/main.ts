import * as THREE from 'three';
import './styles.css';
import {
  BRIDGE, HANOK, LANDMARKS, PLAZA_RADIUS, POND, SCALE, SPAWN, buildIsland, hanokCoast, heightAt, insideHanok, nearbyLandmark,
  regionAt, routeTo, type Landmark, type LandmarkKey, type Region,
} from './island';
import { coastRadius } from './sampleData';
import { BoxIndex, blocked, createPlayer, inputVelocity, step, steerTo, type PlayerState } from './player';
import { buildScene } from './scene';
import { buildVillageView } from './hanok';
import { NPCS, NPC_REACH, buildVillage, npcInReach, routeAcross, worldColliders, type Npc } from './village';
import { PALETTES, VILLAGER_PALETTES, makeCharacter, type CharKind, type Character } from './characters';
import { SCOOTER_SPOTS, createScooter, dismountSpot, driveStep, nearestScooter, type Scooter } from './vehicle';
import {
  COIN_COUNT, DAY_LENGTH, MISSIONS, MORNING, coinsInReach, daylight, markerAt, nextDusk, nextTarget, placeCoins, startMission,
  updateMission, type MissionKey, type MissionRun,
} from './missions';
import { coinsMesh, missionMarkers, parcelMesh, promenadeLamps, scooterMesh, targetPin, twistedShapes, type ScooterView } from './props';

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
      warpTo(x: number, z: number): void;
      character(): CharKind;
      riding(): boolean;
      act(): void;
      coins(): number;
      mission(): MissionKey | null;
      region(): Region;
      night(): number;
      nextCoin(): [number, number] | null;
      camera(): { x: number; y: number; z: number };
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

function load<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* private mode */
  }
}

function start(): void {
  const canvas = $<HTMLCanvasElement>('world');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, lowPower ? 1.25 : 1.75));
  renderer.shadowMap.enabled = !lowPower;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const island = buildIsland();
  const village = buildVillage();
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const world = buildScene(island, { anisotropy, lowPower });
  const { scene, ground, sun, hemi, sea } = world;
  const vview = buildVillageView(village, { anisotropy, lowPower });
  scene.add(vview.group);
  const lamps = promenadeLamps();
  scene.add(lamps);
  const walkable = [ground, vview.ground, vview.group.getObjectByName('bridge-deck')!];
  const colliders = new BoxIndex(worldColliders(island, village));
  const camera = new THREE.PerspectiveCamera(55, 1, 0.3, 2000);

  /* ----------------------------------------------------------- state */
  const STORE = 'duduri97-world-visited';
  const CHAR_KEY = 'duduri97-world-char';
  const COIN_KEY = 'duduri97-world-coins';
  const MISSION_KEY = 'duduri97-world-missions';
  const at = new URLSearchParams(location.hash.slice(1)).get('at') as LandmarkKey | null;
  const startLm = LANDMARKS.find((l) => l.key === at);
  let player: PlayerState = createPlayer(...(startLm ? startLm.door : SPAWN));
  let yaw = 0;
  let pitch = 0.36;
  let dist = coarse ? 17 : 15;
  let target: [number, number] | null = null;
  /** Further waypoints after `target`, for auto-walking. */
  let route: [number, number][] = [];
  /** Where the yellow route line on the minimap points, when not on a mission. */
  let destination: { x: number; z: number; label: string } | null = null;
  let autoRun = false;
  let stuckFor = 0;
  let runToggle = false;
  let jumpQueued = false;
  let current: Landmark | null = null;
  let charKind: CharKind = load<CharKind>(CHAR_KEY, 'hanbok');
  if (!(charKind in PALETTES)) charKind = 'hanbok';
  let emote = 0;
  let emoteUntil = 0;
  let landedAt = -1;
  let wasGrounded = true;
  const keys = new Set<string>();
  const joy = { x: 0, y: 0 };
  const visited = new Set<LandmarkKey>(load<LandmarkKey[]>(STORE, []));
  let celebrated = visited.size >= LANDMARKS.length;
  const coinsTaken = new Set<number>(load<number[]>(COIN_KEY, []));
  const best = load<Partial<Record<MissionKey, number>>>(MISSION_KEY, {});
  let mission: MissionRun | null = null;
  let playTime = 0;
  let dayClock = MORNING;
  /** When set, the clock is fast-forwarding toward this value (lantern mission at dusk). */
  let clockTarget: number | null = null;
  let region: Region = regionAt(player.x, player.z);
  let regionShownAt = -10;

  /* --------------------------------------------------------- avatar */
  let avatar: Character = makeCharacter(charKind);
  scene.add(avatar);
  const parcel = parcelMesh();
  parcel.visible = false;
  function setCharacter(kind: CharKind): void {
    charKind = kind;
    save(CHAR_KEY, kind);
    scene.remove(avatar);
    avatar = makeCharacter(kind);
    scene.add(avatar);
    avatar.add(parcel);
    document.querySelectorAll<HTMLButtonElement>('.pick-item').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.char === kind)));
  }
  avatar.add(parcel);
  parcel.position.set(0, 1.25, -0.62);

  /* -------------------------------------------------------- villagers */
  const npcViews = NPCS.map((n) => {
    const look = VILLAGER_PALETTES[n.look];
    const c = makeCharacter(look.kind, look.palette);
    c.position.set(n.x, heightAt(n.x, n.z), n.z);
    c.rotation.y = n.heading;
    scene.add(c);
    return c;
  });
  const npcLabels = NPCS.map((n) => {
    const el = document.createElement('div');
    el.className = 'lm-label npc';
    el.innerHTML = `<b>💬</b>${n.name}`;
    $('labels').appendChild(el);
    return el;
  });
  let talking: { npc: Npc; line: number } | null = null;

  /* --------------------------------------------------------- scooters */
  let scooters: Scooter[] = SCOOTER_SPOTS.map(([x, z, h], i) => createScooter(i, x, z, h));
  const scooterViews: ScooterView[] = scooters.map((_, i) => {
    const v = scooterMesh(['#4f46e5', '#0d9488', '#e11d48', '#d97706'][i % 4]);
    scene.add(v);
    return v;
  });
  let riding: number | null = null;
  let steerNow = 0;

  /* ------------------------------------------------- coins & missions */
  const coins = placeCoins(village, (x, z) => !blocked(x, z, colliders));
  const coinView = coinsMesh(coins);
  scene.add(coinView.mesh);
  const markers = missionMarkers();
  scene.add(markers);
  const shapes = twistedShapes();
  scene.add(shapes);
  const pin = targetPin();
  scene.add(pin);
  if (best.lanterns) village.lanterns.forEach((_, i) => vview.setLantern(i, true));

  /* -------------------------------------------------------------- HUD */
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
    const done = MISSIONS.filter((m) => best[m.key]).length;
    $('side-count').textContent = `${done}/${MISSIONS.length}`;
    $('side-list').innerHTML = MISSIONS.map((m) => {
      const now = mission?.key === m.key;
      const stars = best[m.key] ? '★'.repeat(best[m.key]!) + '☆'.repeat(3 - best[m.key]!) : '';
      return `<li class="${now ? 'now' : ''}"><button type="button" data-mission="${m.key}">${m.emoji} ${m.title}<span class="stars">${now ? '진행 중' : stars || '시작점 →'}</span></button></li>`;
    }).join('');
    $('coin-count').textContent = `🪙 ${coinsTaken.size}/${COIN_COUNT}`;
  }
  $('quest-list').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button[data-go]') as HTMLButtonElement | null;
    if (btn) goTo(btn.dataset.go as LandmarkKey);
  });
  $('side-list').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button[data-mission]') as HTMLButtonElement | null;
    if (!btn || mission) return;
    const m = MISSIONS.find((d) => d.key === btn.dataset.mission)!;
    walkToPoint(m.start[0], m.start[1], `${m.emoji} ${m.title}`);
  });
  $('quest').addEventListener('click', (e) => {
    if (innerWidth <= 760 && !(e.target as HTMLElement).closest('button')) $('quest').classList.toggle('open');
  });

  /** Waypoints to (x, z): over the bridge when it is on the other island. */
  function waypointsTo(x: number, z: number): [number, number][] {
    return routeAcross(player.x, player.z, x, z);
  }
  function southOfCampus(x: number, z: number): boolean {
    return insideHanok(x, z) > 0 || z > 60;
  }
  function goTo(key: LandmarkKey): void {
    const l = LANDMARKS.find((m) => m.key === key);
    if (!l) return;
    if (riding !== null) dismount();
    // From the promenade, the bridge or the village, come back up the promenade first.
    route = southOfCampus(player.x, player.z) ? [...routeAcross(player.x, player.z, 0, 24), ...routeTo(0, 24, key)] : routeTo(player.x, player.z, key);
    target = route.shift() ?? null;
    destination = { x: l.door[0], z: l.door[1], label: `${l.emoji} ${l.place}` };
    autoRun = true;
    stuckFor = 0;
    canvas.focus();
  }
  function walkToPoint(x: number, z: number, label: string): void {
    if (riding !== null) dismount();
    route = waypointsTo(x, z);
    target = route.shift() ?? null;
    destination = { x, z, label };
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

  let bannerTimer = 0;
  function banner(kind: 'start' | 'ok' | 'fail' | 'region', kicker: string, title: string, sub = ''): void {
    const b = $('banner');
    b.className = `banner ${kind}`;
    $('banner-kicker').textContent = kicker;
    $('banner-title').textContent = title;
    $('banner-sub').textContent = sub;
    b.hidden = true;
    void b.offsetWidth;
    b.hidden = false;
    clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => (b.hidden = true), 2900);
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
    if (destination && Math.hypot(destination.x - l.door[0], destination.z - l.door[1]) < 2) destination = null;
    if (!visited.has(l.key)) {
      visited.add(l.key);
      save(STORE, [...visited]);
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

  /* ------------------------------------------------------ talk & act */
  function openTalk(n: Npc): void {
    talking = { npc: n, line: 0 };
    $('talk-name').textContent = n.name;
    $('talk-line').textContent = n.lines[0];
    $('talk').hidden = false;
    $('card').hidden = true;
  }
  function nextLine(): void {
    if (!talking) return;
    talking.line += 1;
    if (talking.line >= talking.npc.lines.length) return closeTalk();
    $('talk-line').textContent = talking.npc.lines[talking.line];
  }
  function closeTalk(): void {
    talking = null;
    $('talk').hidden = true;
    if (current) $('card').hidden = false;
  }

  function mount(s: Scooter): void {
    riding = s.id;
    target = null;
    route = [];
    emote = 0;
    player = { ...player, x: s.x, z: s.z, y: s.y, vy: 0, grounded: true, heading: s.heading };
    yaw = s.heading + Math.PI;
    toast('🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적', 2600);
  }
  function dismount(): void {
    if (riding === null) return;
    const s = scooters[riding];
    scooters[riding] = { ...s, speed: 0 };
    const [x, z] = dismountSpot(s, colliders);
    player = createPlayer(x, z);
    player.heading = s.heading;
    riding = null;
  }

  type Action = { label: string; run(): void } | null;
  function currentAction(): Action {
    if (talking) return { label: '다음', run: nextLine };
    if (!mission) {
      const m = markerAt(player.x, player.z);
      if (m) return { label: `${m.emoji} ${m.title} 시작`, run: () => beginMission(m.key) };
    }
    if (riding === null) {
      const n = npcInReach(player.x, player.z);
      if (n) return { label: `💬 ${n.name}`, run: () => openTalk(n) };
      const s = nearestScooter(scooters, player.x, player.z);
      if (s) return { label: '🛴 타기', run: () => mount(s) };
      return null;
    }
    return { label: '내리기', run: dismount };
  }
  function act(): void {
    currentAction()?.run();
  }

  let audio: AudioContext | null = null;
  function horn(): void {
    try {
      audio ??= new AudioContext();
      const now = audio.currentTime;
      for (const [f, t0] of [[660, 0], [880, 0.14]] as const) {
        const o = audio.createOscillator();
        const g = audio.createGain();
        o.type = 'square';
        o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, now + t0);
        g.gain.exponentialRampToValueAtTime(0.05, now + t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + t0 + 0.12);
        o.connect(g).connect(audio.destination);
        o.start(now + t0);
        o.stop(now + t0 + 0.13);
      }
    } catch {
      /* no audio */
    }
    toast('빵빵! 🛴', 900);
  }

  function setEmote(kind: number): void {
    if (riding !== null) return;
    emote = kind;
    emoteUntil = playTime + (kind === 2 ? 3.2 : 2);
  }

  /* ----------------------------------------------------------- missions */
  function beginMission(key: MissionKey): void {
    const def = MISSIONS.find((m) => m.key === key)!;
    mission = startMission(key, playTime);
    destination = null;
    target = null;
    route = [];
    if (key === 'delivery') parcel.visible = true;
    if (key === 'lanterns') {
      village.lanterns.forEach((_, i) => vview.setLantern(i, false));
      if (daylight(dayClock).night < 0.6) {
        clockTarget = nextDusk(dayClock) + DAY_LENGTH * 0.06;
        toast('🌇 해가 지는 중이에요…', 2200);
      }
    }
    banner('start', 'MISSION', `${def.emoji} ${def.title}`, def.brief);
    renderQuest();
    renderRun();
  }
  function endMission(): void {
    if (mission?.key === 'delivery') parcel.visible = false;
    if (mission?.key === 'lanterns' && !best.lanterns) village.lanterns.forEach((_, i) => vview.setLantern(i, false));
    if (mission?.key === 'lanterns' && best.lanterns) village.lanterns.forEach((_, i) => vview.setLantern(i, true));
    mission = null;
    renderQuest();
    renderRun();
  }
  function renderRun(): void {
    const box = $('run');
    if (!mission) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const def = MISSIONS.find((m) => m.key === mission!.key)!;
    box.hidden = false;
    box.innerHTML = `<span>${def.emoji} ${def.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">그만두기</button>`;
    $('run-stop').addEventListener('click', () => {
      toast('미션을 멈췄어요.', 1500);
      endMission();
      canvas.focus();
    });
  }
  function tickMission(): void {
    if (!mission) return;
    const def = MISSIONS.find((m) => m.key === mission!.key)!;
    const before = new Set(mission.done);
    const ev = updateMission(mission, village, player.x, player.z, playTime);
    const seconds = playTime - mission.startedAt;
    const t = $('run-t');
    if (t) {
      const left = def.limit ? Math.max(0, def.limit - seconds) : seconds;
      t.textContent = `${Math.floor(left / 60)}:${String(Math.floor(left % 60)).padStart(2, '0')}`;
      t.classList.toggle('low', !!def.limit && left < 15);
    }
    const p = $('run-p');
    if (p) p.textContent = mission.key === 'delivery' ? '→ 전망대' : `${mission.done.size}/${mission.key === 'errors' ? 5 : village.lanterns.length}`;
    if (mission.key === 'lanterns') for (const i of mission.done) if (!before.has(i)) vview.setLantern(i, true);
    if (!ev) return;
    if (ev.kind === 'progress') {
      toast(mission.key === 'errors' ? `🧩 꼬인 도형을 고쳤어요 (${ev.done}/${ev.total})` : `🏮 청사초롱을 켰어요 (${ev.done}/${ev.total})`, 1600);
    } else if (ev.kind === 'success') {
      const prev = best[ev.key] ?? 0;
      best[ev.key] = Math.max(prev, ev.stars);
      save(MISSION_KEY, best);
      banner('ok', 'MISSION CLEAR', `${'★'.repeat(ev.stars)}${'☆'.repeat(3 - ev.stars)}`, `${def.title} 성공! ${Math.round(ev.seconds)}초`);
      window.portalBeacon?.trackAction();
      endMission();
    } else {
      banner('fail', 'MISSION FAILED', '아쉬워요!', `${ev.reason}. 시작점에서 다시 도전해요.`);
      endMission();
    }
  }

  /* -------------------------------------------------------------- input */
  const KEYMAP: Record<string, string> = {
    KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'q', KeyZ: 'q', KeyC: 'c',
  };
  addEventListener('keydown', (e) => {
    if ($('intro').hidden === false) return;
    if ((e.target as HTMLElement).closest('input, textarea, summary, a, button') && e.code !== 'Escape') {
      if (e.code === 'Space' || e.code === 'Enter') return;
    }
    if (!$('bigmap').hidden && e.code !== 'KeyM' && e.code !== 'Escape') return;
    const k = KEYMAP[e.code];
    if (k) {
      keys.add(k);
      if (k !== 'q' && k !== 'c') {
        target = null;
        route = [];
        if (emote) emote = 0;
      }
      e.preventDefault();
    } else if (e.code === 'Space') {
      jumpQueued = true;
      e.preventDefault();
    } else if (e.code === 'KeyE' && !e.repeat) {
      act();
    } else if (e.code === 'KeyH' && !e.repeat) {
      horn();
    } else if (e.code === 'Digit1' && !e.repeat) {
      setEmote(1);
    } else if (e.code === 'Digit2' && !e.repeat) {
      setEmote(2);
    } else if (e.code === 'KeyM' && !e.repeat) {
      toggleBigMap();
    } else if (e.code === 'KeyR' && !e.repeat) {
      runToggle = !runToggle;
      $('btn-run').setAttribute('aria-pressed', String(runToggle));
      toast(runToggle ? '🏃 달리기 켜짐' : '🚶 걷기', 1200);
    } else if (e.code === 'Enter' && current) {
      ($('card').querySelector('[data-open]') as HTMLAnchorElement | null)?.click();
    } else if (e.code === 'Escape') {
      demoMenu.open = false;
      if (!$('bigmap').hidden) toggleBigMap(false);
      if (talking) closeTalk();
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
  let dragging = false;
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
    dragging = true;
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
    dragging = false;
    canvas.classList.remove('dragging');
    if (!wasClick || riding !== null) return;
    const r = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), camera);
    const hit = raycaster.intersectObjects(walkable, false)[0];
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
    document.querySelector('.intro-keys')!.innerHTML = '<li>왼쪽 원으로 이동</li><li>노란 버튼: 타기·대화</li><li>끌어서 시점</li><li>지도 눌러 크게</li>';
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
      emote = 0;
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
    $('btn-jump').addEventListener('click', () => (riding !== null ? horn() : (jumpQueued = true)));
    $('btn-run').addEventListener('click', () => {
      runToggle = !runToggle;
      $('btn-run').setAttribute('aria-pressed', String(runToggle));
    });
    $('btn-act').addEventListener('click', act);
    $('btn-emote').addEventListener('click', () => setEmote(emote === 1 ? 2 : 1));
  }

  /* ------------------------------------------------------------ maps */
  // The whole world painted once, north up; both maps draw from it.
  const MAP_X0 = -580;
  const MAP_Z0 = -580;
  const MAP_W = 1160;
  const MAP_H = 1450;
  const MAP_S = lowPower ? 1 : 1.4;
  const mapImg = document.createElement('canvas');
  mapImg.width = Math.round(MAP_W * MAP_S);
  mapImg.height = Math.round(MAP_H * MAP_S);
  (function paintMap() {
    const g = mapImg.getContext('2d')!;
    const mx = (x: number) => (x - MAP_X0) * MAP_S;
    const mz = (z: number) => (z - MAP_Z0) * MAP_S;
    g.fillStyle = '#9ed8e6';
    g.fillRect(0, 0, mapImg.width, mapImg.height);
    const shape = (cx: number, cz: number, rad: (th: number) => number, shrink: number) => {
      g.beginPath();
      for (let i = 0; i <= 160; i++) {
        const th = (i / 160) * Math.PI * 2;
        const r = rad(th) - shrink;
        const x = cx + r * Math.cos(th);
        const z = cz - r * Math.sin(th);
        if (i) g.lineTo(mx(x), mz(z));
        else g.moveTo(mx(x), mz(z));
      }
      g.closePath();
    };
    for (const [shrink, col] of [[0, '#efe0bd'], [8, '#cfe7b5']] as const) {
      shape(0, 0, (th) => coastRadius(th) / SCALE, shrink);
      g.fillStyle = col;
      g.fill();
      shape(HANOK.x, HANOK.z, hanokCoast, shrink);
      g.fillStyle = col;
      g.fill();
    }
    g.fillStyle = '#bfe0a2';
    for (const p of island.parks) g.fillRect(mx(p.x - p.hx), mz(p.z - p.hz), p.hx * 2 * MAP_S, p.hz * 2 * MAP_S);
    g.strokeStyle = '#ffffff';
    for (const r of island.roads) {
      g.lineWidth = Math.max(2, r.width * MAP_S);
      g.beginPath();
      if (r.horizontal) {
        g.moveTo(mx(r.from), mz(r.at));
        g.lineTo(mx(r.to), mz(r.at));
      } else {
        g.moveTo(mx(r.at), mz(r.from));
        g.lineTo(mx(r.at), mz(r.to));
      }
      g.stroke();
    }
    g.fillStyle = 'rgba(113, 113, 122, 0.4)';
    for (const b of island.buildings) g.fillRect(mx(b.x - b.hx), mz(b.z - b.hz), b.hx * 2 * MAP_S, b.hz * 2 * MAP_S);
    // Campus paths, promenade and bridge.
    g.strokeStyle = '#f8f5ee';
    g.lineCap = 'round';
    g.lineWidth = 4 * MAP_S;
    for (const l of LANDMARKS) {
      g.beginPath();
      g.moveTo(mx(0), mz(0));
      g.lineTo(mx(l.door[0]), mz(l.door[1]));
      g.stroke();
    }
    g.lineWidth = 6 * MAP_S;
    g.beginPath();
    g.moveTo(mx(0), mz(0));
    g.lineTo(mx(0), mz(BRIDGE.z0));
    g.stroke();
    g.fillStyle = '#d6cdbb';
    g.fillRect(mx(BRIDGE.x - BRIDGE.half), mz(BRIDGE.z0), BRIDGE.half * 2 * MAP_S, (BRIDGE.z1 - BRIDGE.z0) * MAP_S);
    g.beginPath();
    g.arc(mx(0), mz(0), PLAZA_RADIUS * MAP_S, 0, Math.PI * 2);
    g.fillStyle = '#f8f5ee';
    g.fill();
    // Village: lanes, houses (dark roofs), pond.
    g.strokeStyle = '#e2cfa8';
    for (const l of village.lanes) {
      g.lineWidth = l.width * MAP_S;
      g.beginPath();
      g.moveTo(mx(l.a[0]), mz(l.a[1]));
      g.lineTo(mx(l.b[0]), mz(l.b[1]));
      g.stroke();
    }
    g.fillStyle = '#4b5563';
    for (const h of village.houses) g.fillRect(mx(h.x - h.hx), mz(h.z - h.hz), h.hx * 2 * MAP_S, h.hz * 2 * MAP_S);
    g.fillStyle = '#6fb7c4';
    g.beginPath();
    g.ellipse(mx(POND.x), mz(POND.z), POND.rx * MAP_S, POND.rz * MAP_S, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#b4432f';
    g.fillRect(mx(village.pavilion.x - 4), mz(village.pavilion.z - 4), 8 * MAP_S, 8 * MAP_S);
  })();

  const mini = $<HTMLCanvasElement>('minimap');
  const mctx = mini.getContext('2d')!;
  const MINI_R = 120;

  /** Points the yellow line follows: mission target, else the chosen destination. */
  function routeLine(): { pts: [number, number][]; label: string } | null {
    if (mission) {
      const t = nextTarget(mission, village, player.x, player.z);
      if (t) return { pts: waypointsTo(t[0], t[1]), label: '' };
    }
    if (destination) {
      if (target) return { pts: [target, ...route], label: destination.label };
      return { pts: waypointsTo(destination.x, destination.z), label: destination.label };
    }
    return null;
  }

  function drawMinimap(): void {
    const W = mini.width;
    const k = W / 2 / MINI_R;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const toMini = (x: number, z: number): [number, number] => {
      const dx = (x - player.x) * k;
      const dz = (z - player.z) * k;
      return [W / 2 + dx * cos - dz * sin, W / 2 + dx * sin + dz * cos];
    };
    const clampRim = ([px, pz]: [number, number], pad: number): [number, number] => {
      const dx = px - W / 2;
      const dz = pz - W / 2;
      const d = Math.hypot(dx, dz);
      const lim = W / 2 - pad;
      return d > lim ? [W / 2 + (dx / d) * lim, W / 2 + (dz / d) * lim] : [px, pz];
    };
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.fillStyle = '#9ed8e6';
    mctx.fillRect(0, 0, W, W);
    mctx.save();
    mctx.translate(W / 2, W / 2);
    mctx.rotate(yaw);
    mctx.scale(k / MAP_S, k / MAP_S);
    mctx.translate(-(player.x - MAP_X0) * MAP_S, -(player.z - MAP_Z0) * MAP_S);
    mctx.drawImage(mapImg, 0, 0);
    mctx.restore();
    // Route line.
    const line = routeLine();
    if (line) {
      const pts = [toMini(player.x, player.z), ...line.pts.map(([x, z]) => toMini(x, z))];
      for (const [w, col] of [[9, 'rgba(66, 32, 6, 0.55)'], [5, '#facc15']] as const) {
        mctx.lineWidth = w;
        mctx.strokeStyle = col;
        mctx.lineJoin = 'round';
        mctx.lineCap = 'round';
        mctx.beginPath();
        pts.forEach(([x, z], i) => (i ? mctx.lineTo(x, z) : mctx.moveTo(x, z)));
        mctx.stroke();
      }
      const end = clampRim(pts[pts.length - 1], 14);
      mctx.beginPath();
      mctx.arc(end[0], end[1], 9, 0, Math.PI * 2);
      mctx.fillStyle = '#facc15';
      mctx.fill();
      mctx.lineWidth = 3;
      mctx.strokeStyle = '#422006';
      mctx.stroke();
    }
    // Coins nearby, scooters, villagers.
    mctx.fillStyle = '#eab308';
    coins.forEach((c, i) => {
      if (coinsTaken.has(i) || Math.hypot(c.x - player.x, c.z - player.z) > MINI_R) return;
      const [x, z] = toMini(c.x, c.z);
      mctx.beginPath();
      mctx.arc(x, z, 4.5, 0, Math.PI * 2);
      mctx.fill();
    });
    for (const s of scooters) {
      if (s.id === riding || Math.hypot(s.x - player.x, s.z - player.z) > MINI_R) continue;
      const [x, z] = toMini(s.x, s.z);
      mctx.fillStyle = '#0d9488';
      mctx.fillRect(x - 5, z - 5, 10, 10);
    }
    for (const n of NPCS) {
      if (Math.hypot(n.x - player.x, n.z - player.z) > MINI_R) continue;
      const [x, z] = toMini(n.x, n.z);
      mctx.beginPath();
      mctx.arc(x, z, 5, 0, Math.PI * 2);
      mctx.fillStyle = '#ffffff';
      mctx.fill();
      mctx.lineWidth = 2.5;
      mctx.strokeStyle = '#7c3aed';
      mctx.stroke();
    }
    const badge = (pos: [number, number], fill: string, text: string, r = 16) => {
      mctx.beginPath();
      mctx.arc(pos[0], pos[1], r, 0, Math.PI * 2);
      mctx.fillStyle = fill;
      mctx.fill();
      mctx.lineWidth = 3;
      mctx.strokeStyle = '#ffffff';
      mctx.stroke();
      mctx.fillStyle = '#ffffff';
      mctx.font = `bold ${r + 1}px sans-serif`;
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillText(text, pos[0], pos[1] + 1);
    };
    if (!mission) for (const m of MISSIONS) if (Math.hypot(m.start[0] - player.x, m.start[1] - player.z) < MINI_R * 1.6) badge(clampRim(toMini(...m.start), 18), '#eab308', m.emoji, 13);
    for (const l of LANDMARKS) badge(clampRim(toMini(l.x, l.z), 20), visited.has(l.key) ? '#059669' : '#4f46e5', String(l.no));
    // North marker on the rim.
    const nPos = clampRim(toMini(player.x, player.z - MINI_R * 3), 13);
    const nEl = $('map-n');
    nEl.style.left = `${(nPos[0] / W) * 100}%`;
    nEl.style.top = `${(nPos[1] / W) * 100}%`;
    // Player arrow: heading in map space.
    const hx = Math.sin(player.heading);
    const hz = Math.cos(player.heading);
    const ax = hx * cos - hz * sin;
    const az = hx * sin + hz * cos;
    mctx.save();
    mctx.translate(W / 2, W / 2);
    mctx.rotate(Math.atan2(ax, -az));
    mctx.beginPath();
    mctx.moveTo(0, -17);
    mctx.lineTo(12, 12);
    mctx.lineTo(0, 6);
    mctx.lineTo(-12, 12);
    mctx.closePath();
    mctx.fillStyle = riding !== null ? '#0d9488' : '#18181b';
    mctx.fill();
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 3;
    mctx.stroke();
    mctx.restore();
  }
  mini.addEventListener('click', () => toggleBigMap(true));

  // Big map: whole world, north up; click a number or marker to go there.
  const big = $<HTMLCanvasElement>('bigmap-canvas');
  const bctx = big.getContext('2d')!;
  const BIG_K = big.width / MAP_W;
  const toBig = (x: number, z: number): [number, number] => [(x - MAP_X0) * BIG_K, (z - MAP_Z0) * BIG_K];
  function drawBigMap(): void {
    bctx.drawImage(mapImg, 0, 0, big.width, big.height);
    bctx.font = '700 16px Pretendard, sans-serif';
    bctx.textAlign = 'center';
    bctx.fillStyle = 'rgba(24, 24, 27, 0.75)';
    const [vx, vz] = toBig(HANOK.x + 95, HANOK.z - 150);
    bctx.fillText('🏯 한옥 마을', vx, vz);
    const [bx, bz] = toBig(BRIDGE.x + 30, (BRIDGE.z0 + BRIDGE.z1) / 2);
    bctx.fillText('돌다리', bx, bz);
    const dot = (pos: [number, number], fill: string, text: string, r: number) => {
      bctx.beginPath();
      bctx.arc(pos[0], pos[1], r, 0, Math.PI * 2);
      bctx.fillStyle = fill;
      bctx.fill();
      bctx.lineWidth = 3;
      bctx.strokeStyle = '#fff';
      bctx.stroke();
      bctx.fillStyle = '#fff';
      bctx.font = `bold ${r}px sans-serif`;
      bctx.textBaseline = 'middle';
      bctx.fillText(text, pos[0], pos[1] + 1);
    };
    for (const m of MISSIONS) dot(toBig(...m.start), '#eab308', m.emoji, 15);
    for (const l of LANDMARKS) dot(toBig(l.x, l.z), visited.has(l.key) ? '#059669' : '#4f46e5', String(l.no), 15);
    const [px, pz] = toBig(player.x, player.z);
    bctx.beginPath();
    bctx.arc(px, pz, 8, 0, Math.PI * 2);
    bctx.fillStyle = '#18181b';
    bctx.fill();
    bctx.lineWidth = 3;
    bctx.strokeStyle = '#facc15';
    bctx.stroke();
  }
  function toggleBigMap(open = $('bigmap').hidden): void {
    $('bigmap').hidden = !open;
    if (open) drawBigMap();
    else canvas.focus();
  }
  $('bigmap-close').addEventListener('click', () => toggleBigMap(false));
  $('bigmap').addEventListener('click', (e) => {
    if (e.target === $('bigmap')) toggleBigMap(false);
  });
  big.addEventListener('click', (e) => {
    const r = big.getBoundingClientRect();
    const cx = ((e.clientX - r.left) / r.width) * big.width;
    const cz = ((e.clientY - r.top) / r.height) * big.height;
    toggleBigMap(false);
    for (const l of LANDMARKS) {
      const [x, z] = toBig(l.x, l.z);
      if (Math.hypot(cx - x, cz - z) < 22) return goTo(l.key);
    }
    for (const m of MISSIONS) {
      const [x, z] = toBig(...m.start);
      if (Math.hypot(cx - x, cz - z) < 22 && !mission) return walkToPoint(m.start[0], m.start[1], `${m.emoji} ${m.title}`);
    }
    const wx = cx / BIG_K + MAP_X0;
    const wz = cz / BIG_K + MAP_Z0;
    if (!blocked(wx, wz, colliders)) walkToPoint(wx, wz, '📍 고른 곳');
  });

  /* ------------------------------------------------------------- sky */
  const DAY_SKY = new THREE.Color('#d4eaf7');
  const DUSK_SKY = new THREE.Color('#f7c59f');
  const NIGHT_SKY = new THREE.Color('#1b2140');
  const sky = new THREE.Color();
  const seaMat = sea.material as THREE.MeshPhongMaterial;
  const SEA_DAY = new THREE.Color('#7cc6e2');
  const SEA_NIGHT = new THREE.Color('#1e3a5f');
  let lastSky = '';
  function applyDaylight(): number {
    const d = daylight(dayClock);
    sky.copy(DAY_SKY).lerp(DUSK_SKY, d.dusk * 0.85).lerp(NIGHT_SKY, d.night);
    (scene.background as THREE.Color).copy(sky);
    (scene.fog as THREE.Fog).color.copy(sky);
    sun.intensity = 0.15 + 2.3 * d.sun;
    sun.color.set('#fff6e8').lerp(new THREE.Color('#ffb070'), d.dusk);
    hemi.intensity = 0.5 + 1.4 * d.sun;
    hemi.color.set('#ffffff').lerp(new THREE.Color('#7d8ad6'), d.night);
    hemi.groundColor.set('#a9c99a').lerp(new THREE.Color('#2b3350'), d.night);
    seaMat.color.copy(SEA_DAY).lerp(SEA_NIGHT, d.night);
    vview.setNight(d.night);
    lamps.setNight(d.night);
    for (const v of scooterViews) v.setHeadlight(d.night);
    const label = d.night > 0.5 ? '🌙 밤' : d.dusk > 0.4 ? (d.phase < 0.5 ? '🌅 새벽' : '🌇 노을') : '☀️ 낮';
    if (label !== lastSky) {
      lastSky = label;
      $('clock').textContent = label;
    }
    return d.night;
  }

  /* ------------------------------------------------------------- loop */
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
  let nightNow = 0;
  const clock = new THREE.Clock();

  const camRay = new THREE.Raycaster();
  const occluders: THREE.Object3D[] = [];
  scene.traverse((o) => {
    if (['buildings', 'landmark', 'houses', 'gate', 'pavilion'].includes(o.name)) occluders.push(o);
  });
  function placeCamera(dt: number): void {
    const d = riding !== null ? Math.max(dist, 16) : dist;
    const pt = riding !== null ? Math.min(pitch, 0.32) : pitch;
    const cx = player.x + Math.sin(yaw) * Math.cos(pt) * d;
    const cz = player.z + Math.cos(yaw) * Math.cos(pt) * d;
    let cy = player.y + 1.7 + Math.sin(pt) * d;
    // Pull the camera in front of roofs and walls between it and the walker.
    const eye = new THREE.Vector3(player.x, player.y + 1.6, player.z);
    const want = new THREE.Vector3(cx, cy, cz);
    const len = want.distanceTo(eye);
    camRay.set(eye, want.sub(eye).normalize());
    camRay.far = len;
    const hit = camRay.intersectObjects(occluders, true)[0];
    const reach = hit ? Math.max(2.2, hit.distance - 0.7) / len : 1;
    const fx = player.x + (cx - player.x) * reach;
    const fz = player.z + (cz - player.z) * reach;
    cy = player.y + 1.7 + (cy - player.y - 1.7) * reach;
    cy = Math.max(cy, heightAt(fx, fz) + 1.2);
    tmp.set(fx, cy, fz);
    const k = first || reduceMotion ? 1 : 1 - Math.exp(-dt * 10);
    camPos.lerp(tmp, k);
    look.lerp(tmp.set(player.x, player.y + 1.6, player.z), first ? 1 : 1 - Math.exp(-dt * 14));
    camera.position.copy(camPos);
    camera.lookAt(look);
    first = false;
  }

  function project(x: number, y: number, z: number, maxD: number): [number, number] | null {
    tmp.set(x, y, z);
    const d = tmp.distanceTo(camera.position);
    tmp.project(camera);
    if (!(tmp.z < 1 && d < maxD && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1)) return null;
    return [((tmp.x + 1) / 2) * canvas.clientWidth, ((1 - tmp.y) / 2) * canvas.clientHeight];
  }

  let lastPrompt = '';
  function frame(): void {
    const rawDt = clock.getDelta();
    const dt = Math.min(0.05, rawDt);
    const t = clock.elapsedTime;
    playTime += dt;
    // Day clock; fast-forward toward dusk when the lantern mission needs it.
    if (clockTarget !== null) {
      // Real time, not the capped frame step, so dusk comes in about 4 s even on slow devices.
      dayClock = Math.min(clockTarget, dayClock + Math.min(1, rawDt) * DAY_LENGTH * 0.12);
      if (dayClock >= clockTarget) clockTarget = null;
    } else if (!reduceMotion) dayClock += dt;
    nightNow = applyDaylight();

    if (keys.has('q')) yaw += dt * 1.8;
    if (keys.has('c')) yaw -= dt * 1.8;
    const fwd = (keys.has('f') ? 1 : 0) - (keys.has('b') ? 1 : 0) + joy.y;
    const right = (keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + joy.x;

    let speed = 0;
    if (riding !== null) {
      const s = driveStep(scooters[riding], { throttle: Math.max(-1, Math.min(1, fwd)), steer: Math.max(-1, Math.min(1, right)), brake: false }, dt, colliders);
      scooters[riding] = s;
      if (s.bumped && Math.abs(s.speed) > 2) toast('쿵! 💥', 700);
      player = { ...player, x: s.x, z: s.z, y: s.y, heading: s.heading, moving: Math.abs(s.speed) > 0.2, grounded: true, vy: 0 };
      speed = Math.abs(s.speed);
      steerNow += (right - steerNow) * Math.min(1, dt * 8);
      // Camera swings in behind the scooter unless the visitor is dragging.
      if (!dragging && !keys.has('q') && !keys.has('c') && Math.abs(s.speed) > 1) {
        const want = s.heading + Math.PI;
        const diff = Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw));
        yaw += diff * Math.min(1, dt * 2.5);
      }
    } else {
      const run = runToggle || keys.has('shift') || Math.hypot(joy.x, joy.y) > 0.95;
      let [vx, vz] = inputVelocity({ forward: fwd, right, run, jump: false, yaw });
      if (vx === 0 && vz === 0 && target) {
        const v = steerTo(player, target, run || autoRun);
        if (v) [vx, vz] = v;
        else target = route.shift() ?? null;
      }
      const before = [player.x, player.z];
      player = step(player, vx, vz, jumpQueued && !emote, dt, colliders);
      jumpQueued = false;
      if (target && Math.hypot(player.x - before[0], player.z - before[1]) < 0.01) {
        stuckFor += dt;
        if (stuckFor > 0.6) {
          target = null;
          route = [];
        }
      } else stuckFor = 0;
      speed = Math.hypot(vx, vz) * (player.moving ? 1 : 0);
      if (speed > 0.5 && emote) emote = 0;
    }
    if (emote && playTime > emoteUntil) emote = 0;
    if (player.grounded && !wasGrounded) landedAt = t;
    wasGrounded = player.grounded;

    // Avatar and scooters.
    const ride = riding !== null ? scooters[riding] : null;
    avatar.position.set(player.x, player.y + (ride ? 0.55 : 0), player.z);
    const turn = player.heading - avatar.rotation.y;
    avatar.rotation.y += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * (ride ? 20 : 12));
    if (ride) avatar.position.add(tmp.set(-Math.sin(ride.heading) * 0.25, 0, -Math.cos(ride.heading) * 0.25));
    avatar.animate(t, { speed, grounded: player.grounded, emote, riding: !!ride, landed: t - landedAt });
    scooters.forEach((s, i) => {
      const v = scooterViews[i];
      v.position.set(s.x, s.y, s.z);
      v.rotation.y = s.heading;
      v.setSpeed(s.speed * dt * 20, i === riding ? steerNow : 0);
    });

    // Villagers: idle, and turn to face whoever talks to them.
    NPCS.forEach((n, i) => {
      const c = npcViews[i];
      const near = Math.hypot(player.x - n.x, player.z - n.z) < 6;
      const want = near ? Math.atan2(player.x - n.x, player.z - n.z) : n.heading;
      const d = Math.atan2(Math.sin(want - c.rotation.y), Math.cos(want - c.rotation.y));
      c.rotation.y += d * Math.min(1, dt * 4);
      c.animate(t + i * 1.7, { speed: 0, grounded: true, emote: talking?.npc === n ? 1 : 0, riding: false, landed: 9 });
    });
    if (talking && Math.hypot(player.x - talking.npc.x, player.z - talking.npc.z) > NPC_REACH + 2) closeTalk();

    // Coins.
    const got = coinsInReach(coins, coinsTaken, player.x, player.z);
    if (got.length) {
      for (const i of got) {
        coinsTaken.add(i);
        coinView.pop(i);
      }
      save(COIN_KEY, [...coinsTaken]);
      renderQuest();
      const cc = $('coin-count');
      cc.classList.remove('bump');
      void cc.offsetWidth;
      cc.classList.add('bump');
      if (coinsTaken.size >= COIN_COUNT) banner('ok', 'COLLECTION', '🪙 엽전 30개 완성!', '섬 구석구석을 다 돌아봤네요. 고마워요!');
      else toast(`🪙 엽전 ${coinsTaken.size}/${COIN_COUNT}`, 900);
    }

    tickMission();
    coinView.update(t, coinsTaken);
    markers.update(t, mission?.key ?? null);
    shapes.update(t, mission?.key === 'errors' ? mission.done : best.errors ? new Set([0, 1, 2, 3, 4]) : new Set(), mission?.key === 'errors');
    const next = mission ? nextTarget(mission, village, player.x, player.z) : null;
    pin.place(next?.[0] ?? 0, next?.[1] ?? 0, !!next && mission?.key !== 'errors', t);

    sun.position.set(player.x + 60, player.y + 110, player.z + 40);
    sun.target.position.set(player.x, player.y, player.z);
    if (!reduceMotion) {
      for (const a of world.animated) a.update(t, dt);
      for (const a of vview.animated) a.update(t, dt);
    }
    placeCamera(dt);

    const near = talking ? null : nearbyLandmark(player.x, player.z);
    if (near !== current) {
      current = near;
      showCard(near);
    }

    // Region banner when crossing into a new area.
    const reg = regionAt(player.x, player.z);
    if (reg !== region && reg !== '바다') {
      region = reg;
      $('region').textContent = reg;
      if (playTime - regionShownAt > 6 && (reg === '한옥 마을' || reg === '돌다리' || reg === '전망 언덕' || reg === '프로젝트 캠퍼스')) {
        regionShownAt = playTime;
        if (!mission) banner('region', 'AREA', reg, reg === '한옥 마을' ? '기와지붕 사이로 청사초롱이 걸린 마을' : '');
      }
    }

    // Context prompt (E).
    const a = currentAction();
    const label = a ? a.label : '';
    if (label !== lastPrompt) {
      lastPrompt = label;
      $('prompt').hidden = !a || coarse;
      $('prompt').innerHTML = a ? `<kbd>E</kbd>${a.label}` : '';
      const btn = $('btn-act');
      btn.hidden = !a;
      btn.textContent = a ? a.label.replace(/^\S+\s/, '').slice(0, 6) || a.label : '';
    }

    renderer.render(scene, camera);

    // Labels above landmarks and nearby villagers.
    LANDMARKS.forEach((l, i) => {
      const p = project(l.x, heightAt(l.x, l.z) + (l.key === 'map' ? 23 : 13), l.z, 460);
      const el = labels[i];
      el.style.display = p ? '' : 'none';
      if (p) el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -100%)`;
    });
    NPCS.forEach((n, i) => {
      const close = Math.hypot(player.x - n.x, player.z - n.z) < 16;
      const p = close ? project(n.x, heightAt(n.x, n.z) + 3, n.z, 60) : null;
      const el = npcLabels[i];
      el.style.display = p && talking?.npc !== n ? '' : 'none';
      if (p) el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -100%)`;
    });

    miniClock += dt;
    if (miniClock > 0.06) {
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
      if (riding !== null) dismount();
      player = createPlayer(l.door[0], l.door[1]);
      target = null;
      route = [];
      yaw = Math.atan2(l.door[0] - l.x, l.door[1] - l.z);
    },
    warpTo: (x, z) => {
      if (riding !== null) dismount();
      player = createPlayer(x, z);
      target = null;
      route = [];
    },
    character: () => charKind,
    riding: () => riding !== null,
    act,
    coins: () => coinsTaken.size,
    mission: () => mission?.key ?? null,
    region: () => regionAt(player.x, player.z),
    night: () => nightNow,
    camera: () => ({ x: camera.position.x, y: camera.position.y, z: camera.position.z }),
    nextCoin: () => {
      const i = coins.findIndex((_, k) => !coinsTaken.has(k));
      return i < 0 ? null : [coins[i].x, coins[i].z];
    },
  };

  document.querySelectorAll<HTMLButtonElement>('.pick-item').forEach((b) => {
    b.addEventListener('click', () => setCharacter(b.dataset.char as CharKind));
  });
  setCharacter(charKind);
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
    if (!startLm) banner('region', 'WELCOME', '프로젝트 캠퍼스', '스쿠터를 타고 섬을 둘러보세요 🛴');
  });
  if (startLm) enter.click();
}
