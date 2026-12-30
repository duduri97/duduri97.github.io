import { LANG, T, saveLang, tr, translatePage } from './lang';
import * as THREE from 'three';
import './styles.css';
import {
  BRIDGE, DEPOT, HANOK, LANDMARKS, PLAZA_RADIUS, POND, SCALE, SPAWN, WALKS, buildIsland, hanokCoast, heightAt, nearbyLandmark,
  regionAt, type Landmark, type LandmarkKey, type Region,
} from './island';
import { coastRadius } from './sampleData';
import { BoxIndex, blocked, createPlayer, inputVelocity, step, steerTo, type PlayerState } from './player';
import { buildScene } from './scene';
import { buildVillageView } from './hanok';
import { NPCS, NPC_REACH, buildVillage, npcInReach, routeAcross, worldColliders, type Npc } from './village';
import { PALETTES, VILLAGER_PALETTES, makeCharacter, viewer, type CharKind, type Character } from './characters';
import { SCOOTER_SPOTS, createScooter, dismountSpot, driveStep, nearestScooter, type Scooter } from './vehicle';
import {
  COIN_COUNT, DAY_LENGTH, MISSIONS, MORNING, coinsInReach, daylight, markerAt, nextDusk, nextTarget, placeCoins, startMission,
  updateMission, type MissionKey, type MissionRun,
} from './missions';
import { coinsMesh, missionMarkers, parcelMesh, promenadeLamps, scooterMesh, targetPin, twistedShapes, type ScooterView } from './props';
import {
  BELLY_LAMPS, BOUGHS, BREAD_MATS, CANA_JARS, EXTRAS, FATHER_HOME, FEAST, GAZE_LIMIT, LOST_SHEEP, NEIGHBOURS,
  BABEL, BABEL_FLOORS, BABEL_SPOT, CAVE_FRONT, GATE_POSTS, GROUPS, HARP_SPOT, KING, NET_SPOT, NOAH_ANIMALS, RAMPART, SEA_LIGHT, SOILS, STABLE_FRONT, STORY_BOXES, TREE_FOOT, WALL_GAPS, WATCH_FIRES, ZONES, ORDER, SCENES, TOMB, chapterAt, chapterDef, chapterLabel, chapterNo, storyCount, currentStep, followChain, gazeAngle, gustPush,
  nextPhase, setSeaPathOpen, setStoryZone, sinkStep, startStory, storyActAt, storyTarget,
  storyZone, updateFather, updateStory, waiting, warmth, yawToward, type ChapterKey, type StoryEvent, type StoryRun,
} from './story';
import { breadView, fatherView, feastView, handLantern, lunchBasket, seaPathView, sheepView, storyMarkers } from './story-view';
import { canaView, creationView, noahView, samaritanView, waterBucket, wineCup } from './story-scenes';
import { jonahView, waterView, zacchaeusView } from './story-extra';
import { babelView, josephView, sowerView } from './story-more';
import { starView, type StarStage } from './story-star';
import { cloak, voiceView } from './story-voice';
import { roadLines, roadView } from './road-view';
import { dawnView } from './story-dawn';
import { tracesView } from './story-traces';
import { wallView } from './story-wall';
import { harpMesh, harpView } from './story-harp';
import { springStories, together, type SpringHooks } from './spring';
import { actsStories } from './acts';
import { ACT_KEYS } from './story-acts';
import { waysStories } from './ways';
import { WAY_KEYS } from './story-ways';
import { createRopePanel } from './rope-panel';
import { storySound } from './story-sound';
import { createHarp } from './harp';
import {
  GAP_STONES, HARVEST, HUSH, MAX_SACKS, NOISES, STRINGS, WALL_DAYS, along, babble, craneSlack, craneSwing, goodYears, heard, leanYears, listenStep, newListening,
  newSearch, searchStep, sideOf, starRoute, stoneFits, wallDay, type Listening, type Search, type YearsRun,
} from './story-play';
import { ANIMAL_NAMES, ARK_KINDS } from './animals';
import { FAR, NEAR, ROAD, nextStop, partOf, type Stop } from './road';
import { GUIDE_STEPS, guideText, newGuide, updateGuide, type Guide, type GuideStep } from './guide';
import { TRIALS, isTrial, type TrialKey } from './trials';
import { createTrialRoom } from './trial-view';
import { PIECE, STOPS, cutPiece, journeyDone, readJourney } from './journey';
import { againScreen, endScreen, layerPart, noticeScreen, type JourneyTravel } from './journey-view';
import { OUTAGE_STOPS, litAt, newOutage, outageDone, readOutage } from './outage';
import { planScreen, playFix, reportScreen, type OutageHooks } from './outage-view';
import { cityLights } from './outage-lights';
import { DELIVERIES, ROAD_OPEN, bikesHome, readDelivery } from './delivery';
import { playDelivery, type DeliveryHooks } from './delivery-view';
import { depot } from './depot';
import { createPhotoRoom, photoSize } from './photo';
import { RACE_GOAL, RATE, clockText, dareOf, newRace, raceOn, shown, type Race } from './race';
import { finishRun, readMine, startRun } from './race-api';
import { BOARD_REACH, BOARD_SPOT, raceBoard } from './race-board';
import { createRaceRoom } from './race-view';

/** The stories through the five project buildings; one at a time, each with its own place kept. */
type TaleKey = 'atlas' | 'outage';
/** What the visit counter hears from the world: only these names plus a building or story name. */
type WorldEvent =
  | 'world_card_opened' | 'world_project_opened' | 'world_try_started' | 'world_try_completed'
  | 'world_story_started' | 'world_story_completed' | 'world_guide_completed' | 'world_photo_saved' | 'world_language_used';
const track = (event: WorldEvent, item: string) => window.portalBeacon?.trackWorld?.(event, item);

declare global {
  interface Window {
    portalBeacon?: { trackAction(): void; trackWorld?(event: WorldEvent, item: string): void };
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
      /** What the road offers next: a story or a project. */
      next(): string | null;
      story(): { key: ChapterKey; step: number } | null;
      storyDone(): ChapterKey[];
      /** Stars of the road that shine for the stories finished so far. */
      roadLit(): number;
      storyTarget(): [number, number] | null;
      father(): [number, number];
      /** The light path on the ground is showing (story of the star). */
      starlight(): boolean;
      /** Turns the view toward a spot, and how far the walker has sunk (extra story on the water). */
      lookAt(x: number, z: number): void;
      sunk(): number;
      /** The brick over the tower: how far off it hangs, and whether E would land it now. */
      crane(): { off: number; good: boolean };
      /** Sacks set on the scale. */
      sacks(): number;
      /** What passes the cave (3 = quiet) and the seconds stood still; the harp string to pluck next. */
      listening(): { phase: number; still: number } | null;
      harp(): number | null;
      /** The key (0 … 3) of the rope to let out next, while the four are on the screen. */
      rope(): number | null;
      /** Spring stories: the bar in the story line (beside the light, the net, behind the reapers). */
      meter(): { at: number; ok: boolean } | null;
      /** The story of the blank map: the stop to do next, or null when it is not being played. */
      journey(): number | null;
      /** The night without lights: the stop to do next, and the neighbourhoods that have power (0..1). */
      outage(): number | null;
      /** The delivery depot: how many of its troubles are solved. */
      delivered(): number;
      power(): Record<LandmarkKey, number>;
      /** Thirty-second tries: the one open now, and the ones solved. */
      trial(): TrialKey | null;
      trialsDone(): TrialKey[];
      /** The scooter race: null, or how it stands and the clock in hundredths. */
      race(): { phase: 'wait' | 'count' | 'run'; steps: number; heading: number; ranked: boolean } | null;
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

translatePage(document.body);
document.documentElement.dataset.ready = '';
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
  const windows = cityLights(island.buildings, lowPower ? 0.3 : 0.5);
  scene.add(windows);
  const depotV = depot();
  scene.add(depotV);
  scene.add(raceBoard());
  const walkable = [ground, vview.ground, vview.group.getObjectByName('bridge-deck')!];
  /** The race is checked against these on its server, so the towers of the stories stay out of them. */
  const raceColliders = new BoxIndex(worldColliders(island, village));
  const colliders = new BoxIndex([...worldColliders(island, village), ...STORY_BOXES]);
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
  const TRIAL_KEY = 'duduri97-world-trials';
  const trialsDone = new Set<LandmarkKey>(load<LandmarkKey[]>(TRIAL_KEY, []).filter(isTrial));
  /** "빈 지도를 채워라" and "불 꺼진 밤": how far they got, and which one is being played now. */
  const JOURNEY_KEY = 'duduri97-world-journey';
  let journey = readJourney(load<unknown>(JOURNEY_KEY, null));
  const OUTAGE_KEY = 'duduri97-world-outage';
  let outage = readOutage(load<unknown>(OUTAGE_KEY, null));
  /** The delivery depot: how many of its troubles are solved. */
  const DELIVERY_KEY = 'duduri97-world-delivery';
  let delivered = readDelivery(load<unknown>(DELIVERY_KEY, 0));
  let tale: TaleKey | null = null;
  /** The scooter race: the visitor's own times, and the run going on now. */
  const RACE_KEY = 'duduri97-world-race';
  let mine = readMine(load<unknown>(RACE_KEY, null));
  /** The time a dare link asks to beat. */
  let dare: number | null = null;
  let racing: { phase: 'wait' | 'count' | 'run'; run: Race; ticket: string | null; goAt: number; last: number } | null = null;
  let celebrated = visited.size >= LANDMARKS.length;
  const coinsTaken = new Set<number>(load<number[]>(COIN_KEY, []));
  const best = load<Partial<Record<MissionKey, number>>>(MISSION_KEY, {});
  let mission: MissionRun | null = null;
  const langBtn = $('btn-lang');
  langBtn.textContent = LANG === 'ko' ? 'EN' : '한국어';
  langBtn.setAttribute('aria-label', LANG === 'ko' ? 'English' : '한국어');
  langBtn.lang = LANG === 'ko' ? 'en' : 'ko';
  langBtn.addEventListener('click', () => {
    // Progress is kept in the browser, so a reload only moves the walker back to the start.
    saveLang(LANG === 'ko' ? 'en' : 'ko');
    const u = new URL(location.href);
    u.searchParams.delete('lang');
    location.replace(u);
  });
  let playTime = 0;
  /** Real seconds for the waits in a story: slow devices draw fewer frames but do not wait longer. */
  let storyTime = 0;
  let dayClock = MORNING;
  /** When set, the clock is fast-forwarding toward this value (lantern mission at dusk). */
  let clockTarget: number | null = null;
  let region: Region = regionAt(player.x, player.z);
  let regionShownAt = -10;
  const STORY_KEY = 'duduri97-world-story';
  const storyDone: ChapterKey[] = load<ChapterKey[]>(STORY_KEY, []).filter((k) => SCENES.some((c) => c.key === k));
  /** Projects the visitor chose to pass by this time. */
  const passedBy = new Set<LandmarkKey>();
  let story: StoryRun | null = null;
  let father: [number, number] = [...FATHER_HOME];
  /** 'wait' at the gate, 'run' toward the walker, 'walk' beside him, 'feast' at the table. */
  let fatherMode: 'wait' | 'run' | 'walk' | 'feast' = 'wait';
  let bleatAt = 0;
  /** Up in the zelkova tree: which bough the walker stands on (삭개오). */
  let bough: number | null = null;
  /** 0 on the water … 1 up to the neck, while walking toward the light (물 위를 걷다). */
  let sunk = 0;
  let waterSince = 0;
  let gustTold = false;
  /** 0 clear … 1 storm: darkens the sky (요나). */
  let gloom = 0;
  /** 바벨탑: when the current brick began to swing, when E works again, and misses on this floor. */
  let craneSince = 0;
  let craneReady = 0;
  let craneMisses = 0;
  let towerSeen = false;
  /** 요셉의 창고: sacks on the scale, sacks in the store, and the years passing after the bell. */
  let sacks = 1;
  let store = 0;
  let perPile = 1;
  let years: { run: YearsRun; lean: boolean; from: number } | null = null;
  /** The first-minute guide, for someone who has not been here before. */
  const GUIDE_KEY = 'duduri97-world-guide';
  let guide: Guide | null =
    !startLm && !visited.size && !storyDone.length && !load<number>(GUIDE_KEY, 0) ? newGuide(player.x, player.z) : null;
  let guideStep: GuideStep | null = null;
  /** A finished extra story whose people are still on stage. */
  let linger: { key: ChapterKey; until: number } | null = null;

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
    avatar.add(parcel, carry);
    document.querySelectorAll<HTMLButtonElement>('.pick-item').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.char === kind)));
  }
  avatar.add(parcel);
  parcel.position.set(0, 1.25, -0.62);
  /** What the walker holds during a chapter: the lunch basket, a lantern, the lost sheep. */
  const carry = new THREE.Group();
  avatar.add(carry);
  const basketHeld = lunchBasket();
  basketHeld.position.set(0.55, 0.55, 0.25);
  const lanternHeld = handLantern();
  lanternHeld.position.set(0.35, 0.85, 0.2);
  const bucketHeld = waterBucket();
  bucketHeld.position.set(0.55, 0.45, 0.25);
  const cupHeld = wineCup();
  cupHeld.position.set(0.45, 0.9, 0.35);

  /* ------------------------------------------------------------ story */
  const seaV = seaPathView();
  const breadV = breadView();
  const sheepV = sheepView();
  const fatherV = fatherView();
  const feastV = feastView();
  const storyMk = storyMarkers();
  const creationV = creationView();
  const noahV = noahView();
  const canaV = canaView();
  const samV = samaritanView();
  const zacV = zacchaeusView();
  const waterV = waterView();
  const jonahV = jonahView();
  const sowerV = sowerView();
  const babelV = babelView();
  const josephV = josephView();
  const starV = starView(reduceMotion);
  const voiceV = voiceView(reduceMotion);
  const wallV = wallView();
  const harpV = harpView(reduceMotion);
  const sound = storySound(() => (audio ??= new AudioContext()));
  const cloakHeld = cloak();
  const harpHeld = harpMesh();
  harpHeld.position.set(0.08, 0.5, 0.5);
  harpHeld.rotation.y = -0.25;
  /** 엘리야: what passes the cave, and how long the walker has stood still. */
  let listening: Listening | null = null;
  /** 느헤미야: quarter turns of each stone, and the gap the view has turned to. */
  let turns = [0, 0, 0, 0];
  let gapSeen: number | null = null;
  /** 다윗: true while a song that was just played to its end is being told to the story. */
  let sung = false;
  const harp = createHarp($('harp'), {
    sound: (i) => {
      sound.string(STRINGS[i]);
      harpV.note(i);
    },
    song: () => {
      sung = true;
      tickStory(true);
      sung = false;
    },
    leave: () => {
      harp.close();
      canvas.focus();
    },
  });
  /** The three spring stories and the three after the lake keep what happens in them to themselves. */
  const ropes = createRopePanel($('ropes'));
  const hooks: SpringHooks = {
    carry,
    sound,
    calm: reduceMotion,
    banner: (kicker, title, sub, ms) => banner('story', kicker, title, sub, ms),
    toast,
    hideToast: () => hideToast(),
    sky: (phase) => (clockTarget = nextPhase(dayClock, phase, DAY_LENGTH)),
    busy: (seconds) => (craneReady = playTime + seconds),
    wave: () => setEmote(1),
    look: (at) => (yaw = yawToward([player.x, player.z], at)),
    place: (at, toward) => placeAt(...at, toward),
    yaw: () => yaw,
    rain: (on) => noahV.setRain(on),
    ropes,
  };
  const spring = together([springStories(hooks), actsStories(hooks), waysStories(hooks)]);
  /** The visit counter only knows the first 21 by name. */
  const counted = (key: ChapterKey) => key !== 'dawn' && !ACT_KEYS.includes(key) && !WAY_KEYS.includes(key);
  /** Looking for the stable by the star alone. */
  let search: Search | null = null;
  const roadV = roadView(village.lanes);
  const tracesV = tracesView();
  const dawnV = dawnView(reduceMotion, lowPower);
  scene.add(roadV, tracesV, dawnV, seaV, breadV, sheepV, fatherV, feastV, storyMk, creationV, noahV, canaV, samV, zacV, waterV, jonahV, sowerV, babelV, josephV, starV, voiceV, wallV, harpV, spring.group);
  const treeLeaf: THREE.MeshLambertMaterial[] = [];
  vview.group.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshLambertMaterial | undefined;
    if (m?.name === 'big-tree-leaf' && !treeLeaf.includes(m)) treeLeaf.push(m);
  });
  /** Pairs trailing the walker to the ark (indices into NOAH_ANIMALS), and where each one is. */
  let followers: number[] = [];
  let chainPos: [number, number][] = [];
  /** The Samaritan's donkey while it walks beside the walker. */
  let donkeyAt: [number, number] | null = null;
  let donkeyHeading = 0;
  /** The night in the garden: how far it has gone, null when nobody waits there. */
  let vigil: 'dusk' | 'night' | 'morning' | null = null;
  /** What the finished stories leave behind; a story being played again starts without it. */
  function renderTraces(): void {
    const left = storyDone.filter((k) => k !== story?.key);
    tracesV.show(new Set(left));
    waterV.setLeft(left.includes('water'));
    jonahV.setLeft(left.includes('jonah'));
    roadV.light(storyDone, !window.__world?.ready);
  }
  /** Puts the second-half scenes the way they ended (done) or as they start (not done). */
  function settleScene(key: ChapterKey, done: boolean): void {
    if (key === 'creation') creationV.setDay(done ? 7 : 0, true);
    if (key === 'noah') {
      followers = [];
      chainPos = [];
      noahV.pairs.forEach((_, i) => noahV.resetPair(i, done));
      noahV.setRain(false);
      noahV.setRainbow(done, true);
    }
    if (key === 'cana') {
      CANA_JARS.forEach((_, i) => canaV.setFilled(i, done));
      canaV.setWine(done);
      canaV.setFeast(done);
    }
    if (key === 'samaritan') {
      samV.setStage(done ? 'inn' : 'lying');
      donkeyAt = null;
    }
    if (key === 'zacchaeus') {
      zacV.setActive(false);
      zacV.setStage(done ? 'home' : 'before');
      NEIGHBOURS.forEach((_, i) => zacV.setRepaid(i, done));
      bough = null;
    }
    if (key === 'water') {
      waterV.setStage('shore');
      sunk = 0;
    }
    if (key === 'jonah') {
      jonahV.setActive(false);
      jonahV.setStage('pier');
      noahV.setRain(false);
    }
    if (key === 'dawn') {
      dawnV.setStage(done ? 'bloom' : 'shut', true);
      vigil = null;
    }
    if (key === 'sower') sowerV.reset(done);
    if (key === 'babel') {
      babelV.setActive(false);
      babelV.reset(done);
      craneSince = playTime;
      craneReady = craneMisses = 0;
      towerSeen = false;
    }
    if (key === 'joseph') {
      josephV.setActive(false);
      josephV.reset(done);
      sacks = 1;
      store = 0;
      years = null;
    }
    if (key === 'star') {
      starV.setActive(false);
      starV.reset(done);
      starV.setPath([]);
      search = null;
    }
    if (key === 'elijah') {
      voiceV.setActive(false);
      voiceV.reset(done);
      listening = null;
      sound.stop();
    }
    if (key === 'nehemiah') {
      wallV.setActive(false);
      wallV.reset(done);
      turns = [0, 0, 0, 0];
      gapSeen = null;
    }
    if (key === 'david') {
      harpV.setActive(false);
      harpV.reset(done);
      harp.close();
    }
    if (spring.owns(key)) spring.settle(key, done);
  }
  for (const k of ['creation', 'noah', 'cana', 'samaritan', ...EXTRAS.map((c) => c.key), 'dawn'] as ChapterKey[]) settleScene(k, storyDone.includes(k));
  // Scenes of chapters already finished stay as they ended.
  if (storyDone.includes('bread')) {
    BREAD_MATS.forEach((_, i) => breadV.setShared(i, true));
    breadV.setBaskets(true);
  }
  if (storyDone.includes('sheep')) sheepV.setLostAt('fold');
  if (storyDone.includes('home')) {
    feastV.visible = true;
    fatherMode = 'feast';
  }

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
  /** What the builders at the tower call out. */
  const speech = GROUPS.map(() => {
    const el = document.createElement('div');
    el.className = 'lm-label npc say';
    el.style.display = 'none';
    $('labels').appendChild(el);
    return el;
  });
  /** And what people say in the stories that keep to themselves. */
  const spoken = Array.from({ length: 7 }, () => {
    const el = document.createElement('div');
    el.className = 'lm-label npc say';
    el.style.display = 'none';
    $('labels').appendChild(el);
    return el;
  });
  let talking: { npc: Npc; line: number } | null = null;
  const ROBOT = NPCS.findIndex((n) => n.id === 'guide');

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
  const coins = placeCoins(village, (x, z) => !blocked(x, z, raceColliders));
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

  const depotLabel = document.createElement('div');
  depotLabel.className = 'lm-label';
  depotLabel.textContent = tr('🛵 배달 본부');
  $('labels').appendChild(depotLabel);
  const boardLabel = document.createElement('div');
  boardLabel.className = 'lm-label';
  boardLabel.textContent = tr('🏆 배달 대회 순위');
  $('labels').appendChild(boardLabel);

  /** What the road offers now; shown in the panel, on the maps and by the yellow line. */
  let next: Stop | null = nextStop(storyDone, visited);
  const building = (key: LandmarkKey) => LANDMARKS.find((l) => l.key === key)!;
  const stopSpot = (s: Stop): [number, number] => (s.kind === 'story' ? chapterDef(s.key).start : building(s.key).door);
  const stopLabel = (s: Stop): string => {
    if (s.kind === 'project') return `${building(s.key).emoji} ${building(s.key).place}`;
    const c = chapterDef(s.key);
    return `${c.emoji} ${c.title}`;
  };
  const partName = (key: ChapterKey) => (partOf(key) === 'old' ? tr('구약') : tr('신약'));

  const stopKicker = (key: ChapterKey) => `${partName(key)} · ${key === 'dawn' ? chapterLabel(chapterDef(key)) : `${chapterNo(key)}/${ORDER.length}`}`;

  /** The one big thing to do: the next story, or the project that belongs to the last one. */
  function renderNext(): void {
    const box = $('road-next');
    box.hidden = !!tale || !!mission;
    if (box.hidden) return;
    if (story) {
      const c = chapterDef(story.key);
      box.innerHTML = `<small>${stopKicker(c.key)}</small><strong>${c.emoji} ${c.title}</strong><span>${tr('진행 중')}</span>`;
      return;
    }
    if (!next) {
      box.innerHTML = `<small>${ORDER.length}/${ORDER.length}</small><strong>${tr('📖 모두 걸었어요')}</strong><span>${tr('차례에서 다시 볼 수 있어요')}</span>`;
      return;
    }
    const [x, z] = stopSpot(next);
    const far = Math.hypot(x - player.x, z - player.z) > FAR;
    const kicker = next.kind === 'story' ? stopKicker(next.key) : tr('이어지는 프로젝트');
    const line = next.kind === 'story' ? chapterDef(next.key).motif : next.link;
    const skip = next.kind === 'project' ? `<button type="button" class="link" data-skip>${tr('건너뛰기')}</button>` : '';
    box.innerHTML = `<small>${kicker}</small><strong>${stopLabel(next)}</strong><span>${line}</span>
      <div class="acts">${far ? `<button type="button" class="btn-primary" data-hop>${tr('바로 가기')}</button><button type="button" class="link" data-walk>${tr('걸어가기')}</button>` : `<button type="button" class="btn-primary" data-walk>${tr('가기 →')}</button>`}${skip}</div>`;
    box.dataset.far = String(far);
  }
  function renderQuest(): void {
    next = nextStop(storyDone, passedBy.size ? new Set([...visited, ...passedBy]) : visited);
    renderNext();
    $('quest-count').textContent = `${visited.size}/${LANDMARKS.length}`;
    $('quest-list').innerHTML = LANDMARKS.map(
      (l) =>
        `<li class="${visited.has(l.key) ? 'done' : ''}"><button type="button" data-go="${l.key}"><span class="n">${visited.has(l.key) ? '✓' : l.no}</span>${l.emoji} ${l.place}<span class="go">${trialsDone.has(l.key) ? tr('🏅 체험') : visited.has(l.key) ? tr('봤어요') : tr('가기 →')}</span></button></li>`,
    ).join('');
    labels.forEach((el, i) => el.classList.toggle('done', visited.has(LANDMARKS[i].key)));

    renderTraces();
    $('road-count').textContent = `${storyCount(storyDone)}/${ORDER.length}`;
    // The quiet scene stands between its two stories, without a number.
    $('road-list').innerHTML = ROAD.flatMap((s) => (s.kind === 'story' ? [s.key] : [])).map((key) => {
      const c = chapterDef(key);
      const now = story ? story.key === key : next?.kind === 'story' && next.key === key;
      const done = storyDone.includes(key);
      const head = key === 'creation' || key === 'star' ? `<li class="part">${partName(key)}</li>` : '';
      return `${head}<li class="story ${now ? 'now' : ''} ${done ? 'done' : ''}"><button type="button" data-chapter="${key}"><span class="n">${done ? '✓' : chapterNo(key) || '·'}</span>${c.emoji} ${c.title}<span class="stars">${story?.key === key ? tr('진행 중') : now ? tr('다음') : ''}</span></button></li>`;
    }).join('');

    for (const [id, s, stops] of [['journey', journey, STOPS], ['outage', outage, OUTAGE_STOPS]] as const) {
      $(`${id}-btn`).hidden = !!story || !!tale || !!mission;
      $(`${id}-go`).textContent = s.step > 0 ? T`이어서 ${s.step + 1}/${stops.length}` : s.finished ? tr('✓ 다시 하기') : tr('시작 →');
    }
    $('depot-btn').hidden = !!story || !!tale || !!mission;
    $('depot-go').textContent = delivered >= DELIVERIES.length ? tr('✓ 다시 하기') : delivered ? T`이어서 ${delivered + 1}/${DELIVERIES.length}` : tr('시작 →');
    $('race-btn').hidden = !!story || !!tale || !!mission;
    $('race-go').textContent = mine.best === null ? tr('도전 →') : T`${clockText(mine.best)}초`;
    $('side-count').textContent = `${MISSIONS.filter((m) => best[m.key]).length}/${MISSIONS.length}`;
    $('side-list').innerHTML = MISSIONS.map((m) => {
      const now = mission?.key === m.key;
      const stars = best[m.key] ? '★'.repeat(best[m.key]!) + '☆'.repeat(3 - best[m.key]!) : '';
      return `<li class="${now ? 'now' : ''}"><button type="button" data-mission="${m.key}">${m.emoji} ${m.title}<span class="stars">${now ? tr('진행 중') : stars || tr('시작점 →')}</span></button></li>`;
    }).join('');
    $('coin-count').textContent = `🪙 ${coinsTaken.size}/${COIN_COUNT}`;
  }
  $('road-next').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button');
    if (!btn || !next || story) return;
    if ('skip' in btn.dataset && next.kind === 'project') {
      passedBy.add(next.key);
      renderQuest();
      pointToNext();
      canvas.focus();
      return;
    }
    $('quest').classList.remove('open');
    if ('hop' in btn.dataset) hopToStop(next);
    else goToStop(next);
  });
  /** The panel offers a jump only while the next stop is far, so it follows the walker. */
  function tickNext(): void {
    if (!next || story || tale || mission) return;
    const [x, z] = stopSpot(next);
    if (String(Math.hypot(x - player.x, z - player.z) > FAR) !== $('road-next').dataset.far) renderNext();
  }
  for (const id of ['fold-road', 'fold-projects', 'fold-play'])
    $(id).addEventListener('toggle', () => {
      const box = $('road-list').querySelector<HTMLElement>('.now');
      if (id === 'fold-road' && $<HTMLDetailsElement>(id).open) box?.scrollIntoView({ block: 'nearest' });
    });
  /** The missions and the depot are on the maps while their list is open. */
  const playShown = () => $<HTMLDetailsElement>('fold-play').open;
  $('more-btn').addEventListener('click', () => {
    const open = $('quest').classList.toggle('open');
    $('more-btn').setAttribute('aria-expanded', String(open));
  });
  $('quest-list').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button[data-go]') as HTMLButtonElement | null;
    if (btn) goTo(btn.dataset.go as LandmarkKey);
  });
  $('road-list').addEventListener('click', (e) => {
    const ch = (e.target as HTMLElement).closest('button[data-chapter]') as HTMLButtonElement | null;
    if (!ch || story || tale || mission) return;
    $('quest').classList.remove('open');
    const s: Stop = { kind: 'story', key: ch.dataset.chapter as ChapterKey };
    const [x, z] = stopSpot(s);
    if (Math.hypot(x - player.x, z - player.z) > FAR) hopToStop(s);
    else goToStop(s);
  });
  $('side-list').addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest('button[data-mission]') as HTMLButtonElement | null;
    if (!btn || mission || story) return;
    const m = MISSIONS.find((d) => d.key === btn.dataset.mission)!;
    walkToPoint(m.start[0], m.start[1], `${m.emoji} ${m.title}`);
  });
  /** Markers in the world: the next story, the one being walked to, and any the walker is close to. */
  function shownStories(): Set<ChapterKey> {
    const show = new Set<ChapterKey>();
    for (const c of SCENES) {
      const [x, z] = c.start;
      const walked = destination && destination.x === x && destination.z === z;
      // Not right in the picture of the story that just ended.
      if (linger?.key === c.key) continue;
      if ((next?.kind === 'story' && next.key === c.key) || walked || Math.hypot(x - player.x, z - player.z) < NEAR) show.add(c.key);
    }
    return show;
  }
  /** The yellow line leads to the next stop of the road. */
  function pointToNext(): void {
    if (!next) return;
    const [x, z] = stopSpot(next);
    destination = { x, z, label: stopLabel(next) };
  }
  function goToStop(s: Stop): void {
    if (s.kind === 'project') return goTo(s.key);
    walkToPoint(...stopSpot(s), stopLabel(s));
  }
  function hopToStop(s: Stop): void {
    if (riding !== null) dismount();
    blink();
    if (s.kind === 'project') warpTo(s.key);
    else {
      const step = chapterDef(s.key).steps[0];
      const first = step.targets[0];
      // Facing where the story goes, unless finding that is the story.
      placeAt(...stopSpot(s), step.hidden || first === 'father' ? undefined : first);
    }
    destination = null;
    canvas.focus();
  }
  /** Waypoints to (x, z): over the bridge when it is on the other island. */
  function waypointsTo(x: number, z: number): [number, number][] {
    return routeAcross(player.x, player.z, x, z);
  }
  function goTo(key: LandmarkKey): void {
    const l = LANDMARKS.find((m) => m.key === key);
    if (!l) return;
    if (riding !== null) dismount();
    route = waypointsTo(...l.door);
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

  const hideToast = () => ($('toast').hidden = true);
  function toast(text: string, ms = 3500): void {
    const t = $('toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout((t as HTMLElement & { _h?: number })._h);
    (t as HTMLElement & { _h?: number })._h = window.setTimeout(() => (t.hidden = true), ms);
  }

  let bannerTimer = 0;
  function banner(kind: 'start' | 'ok' | 'fail' | 'region' | 'story', kicker: string, title: string, sub = '', ms = 2900): void {
    const b = $('banner');
    b.className = `banner ${kind}`;
    $('banner-kicker').textContent = kicker;
    $('banner-title').textContent = title;
    $('banner-sub').textContent = sub;
    b.hidden = true;
    void b.offsetWidth;
    b.hidden = false;
    clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => (b.hidden = true), ms);
  }

  function showCard(l: Landmark | null): void {
    const card = $('card');
    if (!l) {
      card.hidden = true;
      card.innerHTML = '';
      return;
    }
    const isDemo = l.href.includes('duduri97.github.io');
    const trial = TRIALS.find((t) => t.key === l.key);
    // The try comes first until it is solved; after that the real project does.
    const here = taleStop()?.key === l.key;
    const tryFirst = trial && (here || !trialsDone.has(l.key));
    const tryButton = trial ? `<button type="button" class="${tryFirst ? 'btn-primary' : 'btn-ghost'}" data-try>${here ? taleLabel() : `${trial.emoji} ${tryFirst ? tr('30초 체험') : tr('30초 체험 다시')}`}</button>` : '';
    card.innerHTML = `
      <div class="card-top"><span class="emoji" aria-hidden="true">${l.emoji}</span><div><span class="d-label">${l.no} · ${l.place}</span><h2>${l.name}</h2></div></div>
      <p>${here ? taleStop()!.why : l.line}</p>
      <span class="stat">${l.stat}</span>
      <div class="actions">
        ${tryFirst ? tryButton : ''}
        <a class="${tryFirst ? 'btn-ghost' : 'btn-primary'}" href="${l.href}" target="_blank" rel="noreferrer" data-open>${isDemo ? tr('데모 열기 ↗') : tr('저장소 열기 ↗')}</a>
        ${isDemo ? `<a class="btn-ghost" href="https://github.com/duduri97/${l.repo}" target="_blank" rel="noreferrer">GitHub</a>` : ''}
        ${tryFirst ? '' : tryButton}
      </div>
      ${coarse ? '' : `<span class="hint">${trial ? '<kbd>E</kbd> ' + tr('체험') + ' · ' : ''}<kbd>Enter</kbd> ${isDemo ? tr('데모 열기 · 계속 걸으면 닫혀요') : tr('저장소 열기 · 계속 걸으면 닫혀요')}</span>`}`;
    card.hidden = false;
    track('world_card_opened', l.key);
    if (destination && Math.hypot(destination.x - l.door[0], destination.z - l.door[1]) < 2) destination = null;
    if (!visited.has(l.key)) {
      visited.add(l.key);
      save(STORE, [...visited]);
      const turn = next?.kind === 'project' && next.key === l.key;
      renderQuest();
      if (turn && !tale) pointToNext();
      window.portalBeacon?.trackAction();
      if (!celebrated && visited.size >= LANDMARKS.length) {
        celebrated = true;
        toast(tr('🎉 프로젝트 5곳을 모두 둘러봤어요! 고마워요.'), 5000);
      } else {
        toast(T`${l.emoji} ${l.place} 발견! (${visited.size}/${LANDMARKS.length})`, 2200);
      }
    }
  }

  $('card').addEventListener('click', (e) => {
    if (current && (e.target as HTMLElement).closest('[data-open]')) track('world_project_opened', current.key);
    if (current && (e.target as HTMLElement).closest('[data-try]')) openTrial(current.key);
  });

  /* ------------------------------------------- thirty-second tries */
  const piece = cutPiece(island);
  const room = createTrialRoom($<HTMLDialogElement>('room'), piece, reduceMotion, {
    started: (key) => track('world_try_started', key),
    solved: (key) => {
      track('world_try_completed', key);
      trialsDone.add(key);
      save(TRIAL_KEY, [...trialsDone]);
      // Before the page is drawn: it shows the map as it is with this building done.
      afterSolved = tale === 'atlas' && taleStop()?.key === key;
      if (afterSolved) stepJourney(key);
      renderQuest();
    },
    after: () => (afterSolved ? layerPart(piece, journey.step, travel, endJourney) : null),
    project: (key) => track('world_project_opened', key),
    closed: () => {
      if (tale === 'atlas' && journey.step >= STOPS.length) closeJourney();
      if (tale === 'outage' && outage.step >= OUTAGE_STOPS.length) closeOutage();
      if (justDelivered && delivered >= ROAD_OPEN) {
        // A few steps back, where the garage and the scooters on the road are both in view.
        player = createPlayer(...DEPOT_VIEW);
        yaw = yawToward(DEPOT_VIEW, [DEPOT.x, DEPOT.z]);
        first = true;
        toast(tr('🛵 배달이 다시 시작됐어요! 길에서 스쿠터를 찾아보세요.'), 4000);
      }
      justDelivered = false;
      if (current) showCard(current);
      canvas.focus();
      // The number of tries is kept, so people who had solved the first three hear it again at five.
      if (trialsDone.size === TRIALS.length && load<number>(TRIAL_KEY + '-all', 0) !== TRIALS.length) {
        save(TRIAL_KEY + '-all', TRIALS.length);
        toast(tr('🏅 체험 다섯 곳을 모두 풀었어요! 고마워요.'), 5000);
      }
    },
  });
  function standStill(): void {
    keys.clear();
    joy.x = joy.y = 0;
    target = null;
    route = [];
  }
  /** The world stands still while a try is open: no walking, no clock, no drawing. */
  function openTrial(key: string): void {
    if (!isTrial(key) || room.busy) return;
    standStill();
    if (taleStop()?.key !== key) return room.open(key);
    if (tale === 'outage') return openOutage();
    if (journey.step === 0) {
      stepJourney(key);
      return room.show(noticeScreen(piece, travel));
    }
    if (!trialsDone.has(key)) return room.open(key);
    // Solved on an earlier visit: take the layer straight away, or play it again.
    room.show(
      againScreen(key, taleStop()!.why, [
        {
          label: tr('🧩 조각 받고 계속하기'),
          run: () => {
            const { emoji, title, place } = TRIALS.find((t) => t.key === key)!;
            stepJourney(key);
            const part = layerPart(piece, journey.step, travel, endJourney);
            room.show({ emoji, label: place, title, brief: '', body: [part.body], acts: part.acts });
          },
        },
        { label: tr('다시 해 보기'), run: () => room.open(key), ghost: true },
      ]),
    );
  }

  /* ------------------------------------------ the delivery depot */
  const DEPOT_VIEW: [number, number] = [7, -14];
  const atDepot = () => Math.hypot(player.x - DEPOT.door[0], player.z - DEPOT.door[1]) < 5;
  /** Solved now, so the way out of the room looks at the scooters on the road. */
  let justDelivered = false;
  const deliveryHooks: DeliveryHooks = {
    solved: (i) => {
      delivered = Math.max(delivered, i + 1);
      justDelivered = true;
      save(DELIVERY_KEY, delivered);
      renderQuest();
      return i + 1 < DELIVERIES.length ? [{ label: tr('다음 배달 →'), run: () => playDelivery(room, i + 1, reduceMotion, deliveryHooks) }] : [{ label: tr('🛵 섬에서 배달 보기'), run: () => room.close() }];
    },
    project: () => track('world_project_opened', 'api'),
  };
  function openDepot(): void {
    if (room.busy) return;
    standStill();
    playDelivery(room, delivered % DELIVERIES.length, reduceMotion, deliveryHooks);
  }
  /** From the panel or a link: to the garage first, so its empty bays are seen, then the room. */
  function visitDepot(): void {
    if (tale || mission || story || room.busy) return;
    endGuide(false);
    if (talking) closeTalk();
    if (riding !== null) dismount();
    $('quest').classList.remove('open');
    player = createPlayer(...DEPOT.door);
    player.heading = Math.PI;
    yaw = 0;
    standStill();
    canvas.focus();
    window.setTimeout(() => {
      if (atDepot()) openDepot();
    }, 1100);
  }
  $('depot-btn').addEventListener('click', visitDepot);

  /* ------------------------------------------------------ the scooter race */
  /** Which scooter is used: the one that waits at the tile factory. */
  const RACE_BIKE = 1;
  const COUNTDOWN = 3000;
  const raceRoom = createRaceRoom($<HTMLDialogElement>('race-room'), {
    mine: () => mine,
    keep: (m) => {
      mine = m;
      save(RACE_KEY, mine);
      renderQuest();
    },
    start: () => void beginRace(),
    closed: () => {
      clock.getDelta();
      canvas.focus();
    },
  });
  function openRace(): void {
    if (tale || mission || story || racing || room.busy || photoRoom.open || posing !== null) return;
    if (talking) closeTalk();
    standStill();
    raceRoom.board(dare);
  }
  /** Everything at its place, then 3 · 2 · 1. The ticket of the ranking server is asked for meanwhile. */
  async function beginRace(): Promise<void> {
    endGuide(false);
    if (talking) closeTalk();
    if (riding !== null) dismount();
    if (!$('bigmap').hidden) toggleBigMap(false);
    $('quest').classList.remove('open');
    $('banner').hidden = true;
    hideToast();
    standStill();
    emote = 0;
    destination = { x: RACE_GOAL[0], z: RACE_GOAL[1], label: '' };
    const run = newRace();
    const mark = { phase: 'wait' as 'wait' | 'count' | 'run', run, ticket: null as string | null, goAt: 0, last: 0 };
    racing = mark;
    riding = RACE_BIKE;
    parcel.visible = true;
    sitOnRacer();
    yaw = run.scooter.heading + Math.PI;
    $('stage').classList.add('racing');
    $('race-hud').hidden = false;
    $('race-count').hidden = false;
    $('race-count').textContent = '…';
    drawRaceClock();
    canvas.focus();
    window.portalBeacon?.trackAction();
    const ticket = await startRun();
    if (racing !== mark) return;
    mark.ticket = ticket;
    mark.goAt = performance.now() + COUNTDOWN;
    mark.phase = 'count';
  }
  function sitOnRacer(): void {
    if (!racing) return;
    const s = { ...shown(racing.run), id: RACE_BIKE };
    scooters[RACE_BIKE] = s;
    player = { ...player, x: s.x, z: s.z, y: s.y, heading: s.heading, moving: Math.abs(s.speed) > 0.2, grounded: true, vy: 0 };
  }
  function leaveRace(): void {
    racing = null;
    destination = null;
    parcel.visible = false;
    scooters[RACE_BIKE] = { ...scooters[RACE_BIKE], speed: 0 };
    $('stage').classList.remove('racing');
    $('race-hud').hidden = true;
    $('race-count').hidden = true;
    renderQuest();
  }
  function drawRaceClock(): void {
    if (!racing) return;
    const { steps } = racing.run;
    $('race-clock').textContent = clockText(steps);
    const aim = dare ?? mine.best;
    const left = aim === null ? 0 : aim - steps;
    const goal = $('race-aim');
    goal.hidden = aim === null;
    if (aim !== null) goal.textContent = left > 0 ? T`목표 ${clockText(aim)} · ${Math.ceil(left / RATE)}초 남음` : T`목표 ${clockText(aim)} 지남`;
    goal.classList.toggle('late', left <= 0);
  }
  /** One picture of the race: the countdown, or the scooter driven on by the time that really passed. */
  function tickRace(throttle: number, steer: number): void {
    if (!racing || racing.phase === 'wait') return;
    const now = performance.now();
    const count = $('race-count');
    if (racing.phase === 'count') {
      const left = racing.goAt - now;
      const text = left > 0 ? String(Math.ceil(left / 1000)) : tr('출발!');
      if (count.textContent !== text) {
        count.textContent = text;
        count.classList.remove('beat');
        void count.offsetWidth;
        count.classList.add('beat');
      }
      if (left > 0) return;
      racing.phase = 'run';
      racing.last = racing.goAt;
    }
    const { run } = racing;
    raceOn(run, { throttle, steer }, Math.max(0, now - racing.last) / 1000, raceColliders);
    racing.last = now;
    if (run.steps > 70) count.hidden = true;
    sitOnRacer();
    drawRaceClock();
    if (run.state === 'done') arrive(run, racing.ticket);
    else if (run.state !== 'run') {
      const late = run.state === 'late';
      leaveRace();
      banner('fail', 'RACE', late ? tr('시간이 다 됐어요') : tr('화면이 멈췄어요'), late ? tr('90초 안에 도착해야 해요. 다시 도전해요!') : tr('다른 창을 보는 동안은 잴 수 없어요. 다시 도전해요!'));
      dismount();
    }
  }
  function arrive(run: Race, ticket: string | null): void {
    const { steps, path } = run;
    const record = mine.best === null || steps < mine.best;
    const again = mine.runs > 0;
    mine = { ...mine, runs: mine.runs + 1, best: record ? steps : mine.best };
    save(RACE_KEY, mine);
    leaveRace();
    dismount();
    standStill();
    const verdict = ticket
      ? finishRun({ ticket, steps, path, device: coarse ? 'phone' : 'pc', again, dared: dare !== null }).then((a) => (a.ok ? a.data : null))
      : Promise.resolve(null);
    raceRoom.result({ steps, ticket, dare, record: record && again }, verdict);
  }
  function quitRace(): void {
    if (!racing) return;
    leaveRace();
    dismount();
    canvas.focus();
  }
  // Nothing is drawn behind another window, so nobody drives either.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && racing?.phase === 'run') racing.run.state = 'lost';
  });
  $('race-btn').addEventListener('click', openRace);
  $('race-again').addEventListener('click', () => {
    if (racing && racing.phase !== 'wait') void beginRace();
  });
  $('race-stop').addEventListener('click', quitRace);

  /* ------------------------------------------ the blank map, five buildings */
  let afterSolved = false;
  const taleStops = () => (tale === 'outage' ? OUTAGE_STOPS : STOPS);
  const taleStep = () => (tale === 'outage' ? outage.step : journey.step);
  const taleStop = () => (tale && !mission && !story ? (taleStops()[taleStep()] ?? null) : null);
  const taleLabel = () => {
    const n = taleStep();
    if (tale === 'outage') return n === 0 ? tr('🚨 경보 보기') : T`🚨 ${n + 1}/${OUTAGE_STOPS.length} 이어 하기`;
    return n === 0 ? tr('🧩 지도 펴 보기') : T`🧩 ${n + 1}/${STOPS.length} 이어 하기`;
  };
  /** Where the pin and the yellow line lead, until the walker is there. */
  function taleTarget(): [number, number] | null {
    const s = taleStop();
    return s && current?.key !== s.key ? LANDMARKS.find((l) => l.key === s.key)!.door : null;
  }
  const travel: JourneyTravel = {
    ride: () => {
      room.close();
      if (tale !== 'outage') return hopTo(taleStops()[taleStep()].key);
      // First the lights come back here; they are what the visitor has just worked for.
      const n = outage.step;
      const done = LANDMARKS.find((l) => l.key === OUTAGE_STOPS[n - 1].key)!;
      yaw = towardCity(done.key);
      toast(T`💡 ${done.place} 둘레에 불이 들어왔어요`, 2000);
      window.setTimeout(() => {
        if (tale === 'outage' && outage.step === n && !room.busy) hopTo(OUTAGE_STOPS[n].key);
      }, 2000);
    },
    walk: () => {
      room.close();
      goTo(taleStops()[taleStep()].key);
    },
  };
  /** Straight to a building's door, behind a short flash. */
  function blink(): void {
    if (reduceMotion) return;
    const flash = $('flash');
    flash.hidden = false;
    window.setTimeout(() => (flash.hidden = true), 350);
  }
  function hopTo(key: LandmarkKey): void {
    blink();
    warpTo(key);
    if (tale === 'outage') yaw = towardCity(key);
    destination = null;
    // The robot lands beside the walker, not between them and the view.
    const [x, z] = [player.x + Math.cos(yaw) * 2.2, player.z - Math.sin(yaw) * 2.2];
    npcViews[ROBOT].position.set(x, heightAt(x, z), z);
    canvas.focus();
  }
  function warpTo(key: LandmarkKey): void {
    const l = LANDMARKS.find((m) => m.key === key)!;
    if (riding !== null) dismount();
    player = createPlayer(l.door[0], l.door[1]);
    target = null;
    route = [];
    yaw = Math.atan2(l.door[0] - l.x, l.door[1] - l.z);
    player.heading = yaw + Math.PI;
    // The view arrives together with the walker instead of flying through the houses.
    first = true;
  }
  function beginTale(key: TaleKey): void {
    if (tale || mission || story) return;
    endGuide(false);
    if (talking) closeTalk();
    tale = key;
    if (taleStep() === 0) track('world_story_started', key);
    $('quest').classList.remove('open');
    hopTo(taleStops()[taleStep()].key);
    if (current) showCard(current);
    if (key === 'atlas') banner('story', tr('프로젝트 이야기'), tr('🧩 빈 지도를 채워라'), tr('또롱이와 함께 다섯 건물을 돌며 지도 한 조각을 완성해요.'));
    else {
      if (daylight(dayClock).night < 0.95) clockTarget = nextPhase(dayClock, 0.86, DAY_LENGTH);
      outageSince = storyTime;
      banner('story', tr('프로젝트 이야기'), tr('🚨 불 꺼진 밤'), tr('섬의 불이 하나씩 꺼져요. 또롱이와 까닭을 찾아 아침 전에 되살려요.'));
    }
    renderQuest();
    renderRun();
  }
  /** Leaves the story where it is; the button in the panel picks it up again. */
  function pauseTale(): void {
    // Nobody is left standing in the dark: the night was only for the story.
    if (tale === 'outage') clockTarget = nextPhase(dayClock, 0.3, DAY_LENGTH);
    tale = null;
    npcViews[ROBOT].position.set(NPCS[ROBOT].x, heightAt(NPCS[ROBOT].x, NPCS[ROBOT].z), NPCS[ROBOT].z);
    renderQuest();
    renderRun();
    if (current) showCard(current);
  }
  function stepJourney(key: LandmarkKey): void {
    journey = journeyDone(journey, key);
    // A whole map is kept as "done, from the start again".
    save(JOURNEY_KEY, { ...journey, step: journey.step % STOPS.length });
    if (journey.step === STOPS.length) track('world_story_completed', 'atlas');
    renderRun();
  }
  function endJourney(): void {
    room.show(endScreen(piece, (k) => track('world_project_opened', k), () => room.close()));
  }
  function closeJourney(): void {
    journey = { step: 0, finished: true };
    pauseTale();
    toast(tr('🧩 지도를 완성했어요! 이제 자유롭게 둘러보세요.'), 4000);
  }
  $('journey-btn').addEventListener('click', () => beginTale('atlas'));

  /* ------------------------------------------ the night without lights */
  /** When the story began, in real seconds: the neighbourhoods go dark one after another. */
  let outageSince = 0;
  const outageHooks: OutageHooks = {
    started: (fix) => track('world_try_started', fix),
    solved: (fix, goes) => {
      track('world_try_completed', fix);
      stepOutage(goes);
      const l = LANDMARKS.find((m) => m.key === OUTAGE_STOPS[outage.step].key)!;
      return [
        { label: T`${l.emoji} ${l.place}까지 바로 가기`, run: travel.ride },
        { label: tr('🚶 걸어가기'), run: travel.walk, ghost: true },
      ];
    },
    project: (key) => track('world_project_opened', key),
  };
  function stepOutage(goes: number): void {
    outage = outageDone(outage, OUTAGE_STOPS[outage.step].key, goes);
    save(OUTAGE_KEY, outage.step === OUTAGE_STOPS.length ? newOutage(true) : outage);
    if (outage.step === OUTAGE_STOPS.length) track('world_story_completed', 'outage');
    renderRun();
  }
  function openOutage(): void {
    if (outage.step < OUTAGE_STOPS.length - 1) return playFix(room, outage.step, outageHooks);
    planScreen(room, (plan) => {
      stepOutage(1);
      reportScreen(room, outage, plan, outageHooks, () => room.close());
    });
  }
  /** The lights are back, and so is the sun. */
  function closeOutage(): void {
    outage = newOutage(true);
    pauseTale();
    banner('ok', tr('불 꺼진 밤 · 끝'), tr('🌅 아침이 밝아 와요'), tr('섬의 불이 모두 돌아왔어요. 이제 자유롭게 둘러보세요.'), 4000);
  }
  /** The view past a building onto its neighbourhood, or down from the hill: the lights are what matters that night. */
  function towardCity(key: LandmarkKey): number {
    return yawToward([player.x, player.z], key === 'map' ? [0, 0] : [Math.sign(player.x) * 300, Math.sign(player.z) * 300]);
  }
  /** Which neighbourhoods have power: in the story they go out one by one and come back fix by fix. */
  function powered(key: LandmarkKey): boolean {
    if (tale !== 'outage' || litAt(outage.step).includes(key)) return true;
    // The control centre, where the visitor stands, is the last one.
    return storyTime - outageSince < 4.5 + ((LANDMARKS.findIndex((l) => l.key === key) + 4) % 5) * 0.7;
  }
  $('outage-btn').addEventListener('click', () => beginTale('outage'));

  /* ----------------------------------------------------------- photos */
  /** Until when the walker holds still and waves at the camera; the picture is taken then. */
  let posing: number | null = null;
  const photoRoom = createPhotoRoom($<HTMLDialogElement>('photo-room'), {
    kept: (how) => {
      track('world_photo_saved', how);
      if (how === 'save') toast(tr('📷 사진을 저장했어요'), 1800);
    },
    retake: () => startPhoto(),
    closed: () => canvas.focus(),
    failed: () => toast(tr('사진을 만들지 못했어요. 다시 찍어 주세요.'), 2600),
  });
  function startPhoto(): void {
    if (!$('intro').hidden || racing || raceRoom.open || room.busy || photoRoom.open || posing !== null) return;
    keys.clear();
    joy.x = joy.y = 0;
    target = null;
    route = [];
    if (!$('bigmap').hidden) toggleBigMap(false);
    if (riding !== null) {
      scooters[riding] = { ...scooters[riding], speed: 0 };
      yaw = scooters[riding].heading + 0.5;
    } else {
      emote = 1;
      emoteUntil = playTime + 3;
    }
    posing = storyTime + 1.4;
    toast(tr('📷 하나, 둘, 셋!'), 1200);
  }
  /** Draws one frame at the size of the picture, copies it, and puts the screen back. */
  function takePhoto(): void {
    posing = null;
    const [w, h] = photoSize(canvas.clientWidth / Math.max(1, canvas.clientHeight));
    const picture = document.createElement('canvas');
    picture.width = w;
    picture.height = h;
    const ratio = renderer.getPixelRatio();
    renderer.setPixelRatio(1);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    pin.visible = false;
    renderer.render(scene, camera);
    picture.getContext('2d')!.drawImage(canvas, 0, 0, w, h);
    renderer.setPixelRatio(ratio);
    resize();
    renderer.render(scene, camera);
    blink();
    void photoRoom.show(picture, tr(regionAt(player.x, player.z)));
  }
  $('btn-photo').addEventListener('click', startPhoto);

  /* ------------------------------------------------ the first minute */
  function endGuide(completed: boolean): void {
    if (!guide) return;
    guide = null;
    guideStep = null;
    save(GUIDE_KEY, 1);
    $('guide').hidden = true;
    if (!completed) return;
    track('world_guide_completed', 'story');
    toast(tr('👍 이제 노란 선을 따라 다음 이야기로 가요'), 4000);
  }
  function tickGuide(): void {
    if (!guide || $('intro').hidden === false) return;
    const step = updateGuide(guide, { x: player.x, z: player.z, riding: riding !== null, inStory: !!story });
    if (!step) return endGuide(true);
    const show = !mission && !story && !tale;
    if (step !== guideStep || $('guide').hidden === show) {
      guideStep = step;
      $('guide-n').textContent = `${GUIDE_STEPS.indexOf(step) + 1}/${GUIDE_STEPS.length}`;
      $('guide-text').textContent = guideText(step, coarse);
      $('guide').hidden = !show;
    }
  }
  /** Where the yellow pin and line point during the guide. */
  function guideTarget(): [number, number] | null {
    if (!guide || mission || story || tale) return null;
    if (guideStep === 'chapter' && next) return stopSpot(next);
    if (guideStep !== 'scooter') return null;
    const s = [...scooters].sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z))[0];
    return [s.x, s.z];
  }
  $('guide-skip').addEventListener('click', () => {
    endGuide(false);
    canvas.focus();
  });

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
    toast(tr('🛴 스쿠터 탑승! W 가속 · S 브레이크 · A/D 방향 · H 경적'), 2600);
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

  type Action = { label: string; run(): void; /** A long title: the round phone button just says 시작. */ start?: true } | null;
  function currentAction(): Action {
    if (racing) return null;
    if (talking) return { label: tr('다음'), run: nextLine };
    if (story) {
      const lab = riding === null && !years && !harp.shown && !ropes.shown && playTime >= craneReady ? storyActAt(story, player.x, player.z, storyTime) : null;
      if (lab) return { label: lab, run: () => tickStory(true) };
    } else if (!mission && !tale && riding === null) {
      const c = chapterAt(player.x, player.z);
      if (c) return { label: T`${c.emoji} ${c.title} 시작`, run: () => beginChapter(c.key), start: true };
    }
    if (!mission && !story) {
      const m = markerAt(player.x, player.z);
      if (m) return { label: T`${m.emoji} ${m.title} 시작`, run: () => beginMission(m.key), start: true };
    }
    if (riding === null) {
      const n = npcInReach(player.x, player.z);
      // The guide robot walks along during its story, so nobody stands at its place.
      if (n && !(tale && n === NPCS[ROBOT])) return { label: `💬 ${n.name}`, run: () => openTalk(n) };
      if (current && !story && !mission && isTrial(current.key)) {
        const { key } = current;
        if (taleStop()?.key === key) return { label: taleLabel(), run: () => openTrial(key) };
        return { label: T`${TRIALS.find((t) => t.key === key)!.emoji} 체험`, run: () => openTrial(key) };
      }
      if (!mission && !story && !tale && atDepot()) return { label: tr('🛵 배달 본부'), run: openDepot };
      if (!mission && !story && !tale && Math.hypot(player.x - BOARD_SPOT[0], player.z - BOARD_SPOT[1]) < BOARD_REACH)
        return { label: tr('🏆 배달 대회 순위'), run: openRace };
      const s = nearestScooter(scooters, player.x, player.z);
      if (s) return { label: tr('🛴 타기'), run: () => mount(s) };
      return null;
    }
    return { label: tr('내리기'), run: dismount };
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
    toast(tr('빵빵! 🛴'), 900);
  }

  function setEmote(kind: number): void {
    if (riding !== null) return;
    emote = kind;
    emoteUntil = playTime + (kind === 2 ? 3.2 : 2);
  }

  /* ----------------------------------------------------------- missions */
  function beginMission(key: MissionKey): void {
    const def = MISSIONS.find((m) => m.key === key)!;
    if (tale) pauseTale();
    mission = startMission(key, playTime);
    destination = null;
    target = null;
    route = [];
    if (key === 'delivery') parcel.visible = true;
    if (key === 'lanterns') {
      village.lanterns.forEach((_, i) => vview.setLantern(i, false));
      if (daylight(dayClock).night < 0.6) {
        clockTarget = nextDusk(dayClock) + DAY_LENGTH * 0.06;
        toast(tr('🌇 해가 지는 중이에요…'), 2200);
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
    const stop = taleStop();
    box.classList.toggle('story', !!story || !!stop);
    box.classList.toggle('journey', !!stop);
    if (story) {
      const c = chapterDef(story.key);
      box.hidden = false;
      box.innerHTML = `<span>${c.emoji} ${c.title}</span><span class="p" id="run-p"></span><span class="m" id="run-m" aria-hidden="true" hidden><small></small><i><b></b><em></em></i><small></small></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${tr('그만두기')}</button>`;
      $('run-p').textContent = storyHint();
      $('run-stop').addEventListener('click', () => {
        toast(tr('이야기를 멈췄어요. 보라색 표시에서 다시 시작할 수 있어요.'), 2200);
        endStory(false);
        canvas.focus();
      });
      return;
    }
    if (stop) {
      const l = LANDMARKS.find((m) => m.key === stop.key)!;
      box.hidden = false;
      box.innerHTML = `<span>${tale === 'outage' ? tr('🚨 불 꺼진 밤') : tr('🧩 빈 지도를 채워라')}</span><span class="p">${l.emoji} ${l.place} · ${stop.hint}</span><span class="t">${taleStep() + 1}/${taleStops().length}</span><button type="button" id="run-stop">${tr('그만두기')}</button>`;
      $('run-stop').addEventListener('click', () => {
        toast(tr('이야기를 멈췄어요. 왼쪽 놀거리에서 이어서 할 수 있어요.'), 2200);
        pauseTale();
        canvas.focus();
      });
      return;
    }
    if (!mission) {
      box.hidden = true;
      box.innerHTML = '';
      return;
    }
    const def = MISSIONS.find((m) => m.key === mission!.key)!;
    box.hidden = false;
    box.innerHTML = `<span>${def.emoji} ${def.title}</span><span class="p" id="run-p"></span><span class="t" id="run-t"></span><button type="button" id="run-stop">${tr('그만두기')}</button>`;
    $('run-stop').addEventListener('click', () => {
      toast(tr('미션을 멈췄어요.'), 1500);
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
    if (p) p.textContent = mission.key === 'delivery' ? tr('→ 전망대') : `${mission.done.size}/${mission.key === 'errors' ? 5 : village.lanterns.length}`;
    if (mission.key === 'lanterns') for (const i of mission.done) if (!before.has(i)) vview.setLantern(i, true);
    if (!ev) return;
    if (ev.kind === 'progress') {
      toast(mission.key === 'errors' ? T`🧩 꼬인 도형을 고쳤어요 (${ev.done}/${ev.total})` : T`🏮 청사초롱을 켰어요 (${ev.done}/${ev.total})`, 1600);
    } else if (ev.kind === 'success') {
      const prev = best[ev.key] ?? 0;
      best[ev.key] = Math.max(prev, ev.stars);
      save(MISSION_KEY, best);
      banner('ok', 'MISSION CLEAR', `${'★'.repeat(ev.stars)}${'☆'.repeat(3 - ev.stars)}`, T`${def.title} 성공! ${Math.round(ev.seconds)}초`);
      window.portalBeacon?.trackAction();
      endMission();
    } else {
      banner('fail', 'MISSION FAILED', tr('아쉬워요!'), T`${ev.reason}. 시작점에서 다시 도전해요.`);
      endMission();
    }
  }

  /* -------------------------------------------------------------- story */
  function dropCarry(): void {
    carry.remove(basketHeld, lanternHeld, bucketHeld, cupHeld, cloakHeld, harpHeld);
    spring.drop();
    if (sheepV.lost.parent === carry) sheepV.setLostAt(storyDone.includes('sheep') ? 'fold' : 'hill');
  }
  /** Moves the walker to another place, with the camera already behind him. */
  function placeAt(x: number, z: number, face?: [number, number]): void {
    player = createPlayer(x, z);
    target = null;
    route = [];
    keys.clear();
    if (face) {
      yaw = yawToward([x, z], face);
      player.heading = yaw + Math.PI;
    }
    first = true;
  }
  /** Opens the place out at sea a step is played in, or brings the walker back ashore. */
  function enterZone(c: ReturnType<typeof chapterDef>, zone: ReturnType<typeof storyZone>, ashore?: [number, number]): void {
    if (storyZone() === zone) return;
    setStoryZone(zone);
    sunk = 0;
    if (zone) placeAt(...ZONES[zone].spawn, zone === 'water' ? SEA_LIGHT : [ZONES[zone].x + (zone === 'lake' ? -200 : 200), ZONES[zone].z]);
    else if (ashore) placeAt(...ashore, [ashore[0], ashore[1] + 40]);
    else placeAt(...c.start, c.key === 'shore' ? NET_SPOT : [0, c.start[1]]);
  }
  /** Puts a chapter's scene back the way it was before it started (or as it ended, if done before). */
  function resetScene(key: ChapterKey): void {
    if (key === 'sea') {
      setSeaPathOpen(false);
      seaV.setOpen(false);
    } else if (key === 'bread') {
      const was = storyDone.includes('bread');
      BREAD_MATS.forEach((_, i) => breadV.setShared(i, was));
      breadV.setBaskets(was);
    } else if (key === 'sheep') {
      sheepV.setLostAt(storyDone.includes('sheep') ? 'fold' : 'hill');
    } else if (key !== 'home') {
      settleScene(key, storyDone.includes(key));
    } else {
      const was = storyDone.includes('home');
      feastV.visible = was;
      fatherMode = was ? 'feast' : 'wait';
      father = [...FATHER_HOME];
    }
  }
  function beginChapter(key: ChapterKey): void {
    const c = chapterDef(key);
    if (riding !== null) dismount();
    if (linger) settleScene(linger.key, true);
    linger = null;
    story = startStory(key, storyTime);
    destination = null;
    target = null;
    route = [];
    resetScene(key);
    if (key === 'bread') {
      BREAD_MATS.forEach((_, i) => breadV.setShared(i, false));
      breadV.setBaskets(false);
      carry.add(basketHeld);
    }
    if (key === 'sheep') {
      sheepV.setLostAt('hill');
      carry.add(lanternHeld);
    }
    if (key === 'creation' || key === 'cana') settleScene(key, false);
    if (c.extra) settleScene(key, false);
    if (key === 'zacchaeus') zacV.setActive(true);
    if (key === 'jonah') jonahV.setActive(true);
    if (key === 'babel') babelV.setActive(true);
    if (key === 'joseph') josephV.setActive(true);
    if (key === 'star') starV.setActive(true);
    if (key === 'elijah') {
      voiceV.setActive(true);
      carry.add(cloakHeld);
    }
    if (key === 'nehemiah') wallV.setActive(true);
    if (key === 'david') harpV.setActive(true);
    if (spring.owns(key)) spring.begin(key);
    // Their first place may lie behind the visitor.
    if (key === 'elijah' || key === 'nehemiah' || key === 'david' || spring.owns(key)) yaw = yawToward([player.x, player.z], c.steps[0].targets[0] as [number, number]);
    if (key === 'noah') {
      settleScene('noah', false);
      noahV.setRain(true);
    }
    if (key === 'samaritan') {
      settleScene('samaritan', false);
      donkeyAt = [player.x - 1.6, player.z - 1.6];
      samV.startPassers();
    }
    if (key === 'home') {
      feastV.visible = false;
      fatherMode = 'wait';
      father = [...FATHER_HOME];
    }
    const d = daylight(dayClock);
    // The star has to be seen for the whole story: full night, and it stays (see holdNight).
    if (c.time === 'night' && d.night < (key === 'star' ? 0.96 : 0.6)) {
      clockTarget = nextPhase(dayClock, 0.86, DAY_LENGTH);
      toast(tr('🌙 밤이 되는 중이에요…'), 2200);
    } else if (c.time === 'dusk' && !(d.dusk > 0.4 && d.phase > 0.5)) {
      clockTarget = nextPhase(dayClock, 0.73, DAY_LENGTH);
      toast(tr('🌇 해가 지는 중이에요…'), 2200);
    } else if (c.time === 'before-dawn' && !(d.phase > 0.05 && d.phase < 0.18)) {
      clockTarget = nextPhase(dayClock, 0.1, DAY_LENGTH);
      toast(tr('🌌 새벽이 오기 전, 어두운 밤이에요…'), 2200);
    } else if (c.time === 'day' && (d.night > 0 || d.dusk > 0.2)) {
      clockTarget = nextPhase(dayClock, 0.42, DAY_LENGTH);
      toast(tr('☀️ 날이 밝는 중이에요…'), 2200);
    }
    bleatAt = playTime + 1.5;
    banner('story', `${partName(key)} · ${chapterLabel(c)}`, `${c.emoji} ${c.title}`, c.intro, 4200);
    window.portalBeacon?.trackAction();
    if (counted(key)) track('world_story_started', key);
    renderQuest();
    renderRun();
  }
  function endStory(finished: boolean): void {
    if (!story) return;
    const key = story.key;
    story = null;
    if (finished && counted(key)) track('world_story_completed', key);
    dropCarry();
    enterZone(chapterDef(key), null);
    if (!finished || key === 'water') resetScene(key);
    // The people of an extra story stay for a last wave, then the scene settles.
    else if (chapterDef(key).extra) linger = { key, until: playTime + (key === 'star' ? 60 : 9) };
    renderQuest();
    renderRun();
  }
  function bleat(volume: number): void {
    try {
      audio ??= new AudioContext();
      const now = audio.currentTime;
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = 'sawtooth';
      o.frequency.setValueAtTime(520, now);
      o.frequency.linearRampToValueAtTime(430, now + 0.45);
      const lfo = audio.createOscillator();
      const lg = audio.createGain();
      lfo.frequency.value = 22;
      lg.gain.value = 30;
      lfo.connect(lg).connect(o.frequency);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, 0.05 * volume), now + 0.05);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
      o.connect(g).connect(audio.destination);
      o.start(now);
      lfo.start(now);
      o.stop(now + 0.52);
      lfo.stop(now + 0.52);
    } catch {
      /* no audio */
    }
  }
  /** Where the pin and the yellow line point during a chapter (nothing while searching). */
  function storyPin(): [number, number] | null {
    if (!story || bough !== null) return null;
    const s = currentStep(story);
    if (s.hidden || atCrane()) return null;
    // Nothing stands before the door in the garden: first the night, then its own light.
    if (story.key === 'dawn' && story.step > 0) return null;
    // At the cave, at a gap or at the harp the pin would only stand in the way.
    if ((s.held && atCave()) || gapInReach() !== null || (story.key === 'david' && story.step > 0 && nearTo(HARP_SPOT, 4))) return null;
    const at = spring.pin(story, [player.x, player.z]);
    if (at !== undefined) return at;
    if (s.targets.includes('father')) return father;
    return storyTarget(story, player.x, player.z);
  }
  /** No map and no yellow line: the star is the only guide. */
  const byStar = () => story?.key === 'star' && !!currentStep(story).hidden;
  /** It does not dawn in the middle of the story, nor while its people are still there for a picture. */
  const holdNight = () => ((story ?? linger)?.key === 'star' || tale === 'outage') && daylight(dayClock).night > 0.95;
  /** These stay in the light they were set in, however long the visitor takes. */
  const holdDusk = () => !!story && (['elijah', 'nehemiah', 'david', 'dawn'].includes(story.key) || spring.owns(story.key));
  function tickStar(dt: number): void {
    if (!byStar()) {
      if (search) starV.setPath([]);
      search = null;
      return;
    }
    const d = Math.hypot(STABLE_FRONT[0] - player.x, STABLE_FRONT[1] - player.z);
    const was = search ?? newSearch(d);
    search = searchStep(was, d, dt);
    if (search.shown > 0 && !was.shown) toast(tr('✨ 별빛이 길을 비춰 줘요'), 2400);
    if (search.shown > 0) starV.setPath(along([[player.x, player.z], ...starRoute([player.x, player.z], STABLE_FRONT)], 2.6, 14));
    else if (was.shown > 0) starV.setPath([]);
  }
  const nearTo = ([x, z]: readonly [number, number], r: number) => Math.hypot(player.x - x, player.z - z) < r;
  const atCave = () => nearTo(CAVE_FRONT, 8);
  const atWall = () => story?.key === 'nehemiah' && (story.step === 1 || story.step === 3);
  /** The nearest gap of this step that is still open, within so many units. */
  function openGap(within: number): number | null {
    if (!story || !atWall()) return null;
    const first = story.step === 1 ? 0 : 2;
    let best: number | null = null;
    let bestD = within;
    for (const k of [0, 1]) {
      const d = Math.hypot(WALL_GAPS[first + k][0] - player.x, WALL_GAPS[first + k][1] - player.z);
      if (!story.done.has(k) && d < bestD) {
        bestD = d;
        best = first + k;
      }
    }
    return best;
  }
  const gapInReach = () => openGap(2.6);
  /** Shows the stone of the gap ahead; the view turns to the wall once, when the walker gets there. */
  function tickWall(): void {
    if (story?.key !== 'nehemiah') return;
    wallV.aim(openGap(8));
    const n = gapInReach();
    if (n === null || n === gapSeen) return;
    gapSeen = n;
    yaw = yawToward([player.x, player.z], [RAMPART.x, WALL_GAPS[n][1]]);
    pitch = Math.min(pitch, 0.3);
  }
  interface FixedView {
    eye: [number, number, number];
    at: [number, number, number];
  }
  /** A view from the side or the front, where the walker would otherwise hide what the scene is about. */
  function sceneView(): FixedView | null {
    if (!story || posing !== null || riding !== null) return null;
    // A tall phone sees less from side to side: stand further back.
    const back = camera.aspect < 0.8 ? 1.4 : 1;
    if (listening && atCave()) {
      const y = heightAt(...CAVE_FRONT);
      return { eye: [CAVE_FRONT[0] + 1.5, y + 4.4, CAVE_FRONT[1] + 7.7], at: [CAVE_FRONT[0], y + 1.7, CAVE_FRONT[1] - 1] };
    }
    const n = gapInReach();
    if (n !== null) {
      const z = WALL_GAPS[n][1];
      const y = heightAt(RAMPART.x, z);
      // From the gate's side, where nobody stands.
      const side = n < 2 ? 1 : -1;
      return { eye: [RAMPART.x + 9 * back, y + 3.2 * back, z + side * 5 * back], at: [RAMPART.x + 0.8, y + 1.3, z + side * 0.7] };
    }
    if (story.key === 'david' && story.step > 0 && (harp.shown || story.step === 2) && nearTo(HARP_SPOT, 4)) {
      const y = heightAt(...HARP_SPOT);
      // On a phone held sideways the strings take the lower half: look lower, so king and player stay above them.
      const low = harp.shown && canvas.clientHeight < 440 ? 2.6 : 0;
      return { eye: [HARP_SPOT[0] + 6.5 * back, y + 3 * back, HARP_SPOT[1] + 6 * back], at: [HARP_SPOT[0] - 4, y + 1.5 - low, HARP_SPOT[1] - 0.4] };
    }
    return spring.view(story, [player.x, player.z], back);
  }
  let fixed: FixedView | null = null;
  let fixedFor = 0;
  let fixedView = 0;
  function placeStone(at: [number, number] | undefined): void {
    const n = WALL_GAPS.findIndex((p) => p === at);
    if (n < 0) return;
    wallV.turn(n, GAP_STONES[n].need + 4 * Math.floor(turns[n] / 4));
    wallV.fill(n);
    window.setTimeout(() => sound.thud(), 550);
  }
  /** Wind, quake and fire go by on their own; then only standing still lets the small voice be heard. */
  function tickVoice(dt: number): void {
    if (!listening || story?.key !== 'elijah') return;
    if (!atCave()) return sound.hush(0);
    const was = listening;
    listening = listenStep(was, player.moving || !player.grounded || riding !== null, dt);
    const { phase } = listening;
    if (was.phase === 0 && was.at === 0) sound.noise('wind', NOISES[0].seconds);
    if (phase !== was.phase) {
      toast([tr('💨 바람이 지나갔어요. 바람 속에는 아무 말도 없었어요'), tr('🪨 땅이 멎었어요. 흔들림 속에도 없었어요'), tr('🔥 불길이 지나갔어요. 불 속에도 없었어요. 이제… 고요해요')][was.phase], 3400);
      if (phase < NOISES.length) sound.noise(NOISES[phase].key, NOISES[phase].seconds);
    }
    sound.hush(phase < NOISES.length ? 0 : listening.still / HUSH);
  }
  function tickHarp(): void {
    if (harp.shown && (story?.key !== 'david' || !nearTo(HARP_SPOT, 2.8))) harp.close();
    harp.update(storyTime);
  }
  /** Working the crane: the pin would hide the brick, and the camera steps back to show the whole tower. */
  const atCrane = () => story?.key === 'babel' && story.step === 0 && Math.hypot(player.x - BABEL_SPOT[0], player.z - BABEL_SPOT[1]) < 4;
  let starLook = 0;
  let craneView = 0;
  function storyHint(): string {
    if (!story) return '';
    const s = currentStep(story);
    const said = spring.hint(story);
    if (said) return said;
    if (story.key === 'sheep' && story.step === 0) {
      const w = warmth(Math.hypot(LOST_SHEEP[0] - player.x, LOST_SHEEP[1] - player.z));
      return w > 0.88 ? tr('바로 옆이에요!') : w > 0.7 ? tr('메에— 아주 가까워요') : w > 0.45 ? tr('메에— 소리가 커져요') : w > 0.2 ? tr('메에… 멀리서 들려요') : tr('소리가 안 들려요');
    }
    if (story.key === 'creation') return T`${s.hint} (${story.done.size}/7일)`;
    if (story.key === 'noah' && story.step === 0) return T`${s.hint} (${story.done.size}/7쌍)`;
    if (story.key === 'cana' && story.step < 6) {
      const filled = Math.floor(story.step / 2) * 2 + (story.step % 2 === 1 ? story.done.size : 0);
      return T`${s.hint} · 항아리 ${filled}/6`;
    }
    if (story.key === 'bread' && story.step === 0) return T`${s.hint} (${story.done.size}/${s.targets.length}) · 떡 5 · 물고기 2`;
    if (story.key === 'water' && story.step === 1) return sunk > 0.05 ? tr('가라앉고 있어요! 불빛 쪽으로 눈을 돌려요') : s.hint;
    if (story.key === 'sower' && waiting(story, storyTime)) return story.step === 1 ? tr('🌱 씨앗마다 어떻게 되는지 지켜봐요') : tr('🌾 이삭이 익어 가요…');
    if (story.key === 'babel' && story.step === 0) return T`${s.hint} (${story.done.size}/${BABEL_FLOORS}층)`;
    if (story.key === 'elijah' && listening) {
      if (!atCave()) return tr('동굴 앞으로 돌아가요');
      if (listening.phase < NOISES.length) return [tr('💨 큰 바람이 몰아쳐요'), tr('🪨 땅이 흔들려요'), tr('🔥 불길이 지나가요')][listening.phase];
      return player.moving ? tr('👣 발소리에 묻혀요. 손을 떼고 가만히 서 보세요') : tr('🤫 그대로 가만히… 작은 소리가 들려요');
    }
    if (story.key === 'nehemiah' && story.step > 0) {
      const jobs = [0, 0, 2, 2, 4][story.step] + (story.step === 2 ? 0 : story.done.size);
      return T`${s.hint} (${story.done.size}/${s.targets.length}) · ${WALL_DAYS}일 중 ${wallDay(jobs)}일`;
    }
    if (search && search.stuck > 6) {
      const side = sideOf(yaw, [player.x, player.z], STABLE_FRONT);
      return { ahead: tr('🌟 별이 앞에 있어요. 그대로 걸어요'), left: tr('🌟 별은 왼쪽에 있어요. 고개를 돌려요'), right: tr('🌟 별은 오른쪽에 있어요. 고개를 돌려요'), behind: tr('🌟 별은 뒤쪽에 있어요. 돌아서요') }[side];
    }
    if (story.key === 'joseph' && story.step < 2) {
      if (years) {
        const y = Math.min(years.run.stock.length, Math.floor((storyTime - years.from) / YEAR_LENGTH) + 1);
        return T`${years.lean ? tr('🍂 흉년') : tr('🌾 풍년')} ${y}년째 · 창고 ${Math.max(0, years.run.stock[y - 1])}자루`;
      }
      return story.step === 0
        ? T`거둔 ${HARVEST.good}자루 중 ${sacks}자루 모으기 · 한 해에 ${HARVEST.eaten}자루는 먹어요`
        : T`거둔 ${HARVEST.lean}자루에 ${sacks}자루 보태기 · 한 해에 ${HARVEST.eaten}자루 필요 · 창고 ${store}`;
    }
    if (s.targets.length > 1) return `${s.hint} (${story.done.size}/${s.targets.length})`;
    return s.hint;
  }
  /** E at another place of the step, or at the right one with the wrong timing or amount. */
  function applyTry(ev: Extract<StoryEvent, { kind: 'other' | 'miss' }>): void {
    if (spring.owns(ev.key)) return spring.apply(ev);
    if (ev.kind === 'other') {
      if (ev.key === 'sower') toast(SOILS.find((s) => s.at === ev.at)!.fate, 3400);
      if (ev.key === 'babel') {
        const { hello } = GROUPS.find((g) => g.at === ev.at)!;
        setEmote(1);
        toast(T`${hello} 👋 말은 달라도 반갑게 손을 흔들어요. 말이 통하는 이웃은 어디 있을까요?`, 3200);
      }
      if (ev.key === 'joseph') {
        sacks = (sacks % MAX_SACKS) + 1;
        josephV.setScale(sacks);
      }
      return;
    }
    if (ev.key === 'babel') {
      babelV.drop(craneOff(), false);
      craneMisses += 1;
      craneReady = playTime + 0.9;
      toast(tr('🧱 앗, 비껴갔어요. 초록빛일 때 다시 놓아 봐요'), 1800);
    }
    if (ev.key === 'joseph') ringYears(ev.step === 1);
    if (ev.key === 'nehemiah') {
      const n = gapInReach();
      if (n !== null) wallV.turn(n, (turns[n] += 1));
    }
    if (ev.key === 'david') {
      harp.open(story!.done.size);
      placeAt(...HARP_SPOT, KING);
      pitch = 0.2;
    }
  }
  const starStage = (s: StarStage) => starV.setStage(s);
  const craneFloor = () => (story?.key === 'babel' && story.step === 0 ? story.done.size : 0);
  const craneOff = () => craneSwing(playTime - craneSince, craneFloor());
  const craneGood = () => Math.abs(craneOff()) < craneSlack(craneMisses, coarse);
  /** Seconds one year takes to pass in front of the storehouse. */
  const YEAR_LENGTH = 0.55;
  const plan = (lean: boolean) => (lean ? leanYears(sacks, store) : goodYears(sacks));
  function ringYears(lean: boolean): void {
    years = { run: plan(lean), lean, from: storyTime };
    hideToast();
    if (!lean) perPile = sacks;
    josephV.ring();
    josephV.setMood(years.run.end === 'hungry' || years.run.end === 'little');
  }
  /** Lets the years pass one by one, then says how it went. A wrong amount just starts over. */
  function tickYears(): void {
    if (!years) return;
    const { run, lean, from } = years;
    const y = Math.floor((storyTime - from) / YEAR_LENGTH);
    josephV.setStock(run.stock[Math.min(y, run.stock.length - 1)], perPile);
    if (storyTime - from < Math.max(3, run.stock.length) * YEAR_LENGTH + 0.4) return;
    years = null;
    if (run.end !== 'ok') {
      toast(T`🏺 ${run.say}. 저울을 바꾸고 다시 종을 쳐 봐요`, 4600);
      josephV.setMood(false);
      josephV.setStock(lean ? store : 0, perPile);
    } else if (!lean) {
      store = run.stock[run.stock.length - 1];
      sacks = 1;
      josephV.setScale(1);
      josephV.setLean(true);
      banner('story', tr('요셉의 창고'), tr('🍂 흉년이 왔어요'), T`창고에 ${store}자루가 있어요. 이제 해마다 얼마씩 나눌까요?`);
    } else {
      josephV.callBrothers();
      banner('story', tr('요셉의 창고'), tr('👣 먼 길을 온 사람들'), tr('흉년을 피해 곡식을 구하러 왔어요. 그런데… 낯익은 얼굴이에요.'));
    }
  }
  function applyStory(ev: StoryEvent): void {
    if (ev.kind === 'other' || ev.kind === 'miss') return applyTry(ev);
    const c = chapterDef(ev.key);
    switch (ev.effect) {
      case 'create':
      case 'rest': {
        const day = ev.kind === 'step' ? ev.done : 7;
        creationV.setDay(day);
        if (day === 1) clockTarget = nextPhase(dayClock, 0.3, DAY_LENGTH);
        const DAYS: [string, string][] = [
          [tr('💡 빛이 생겼어요'), tr('깜깜한 어둠 속에 첫 빛이 비쳐요')],
          [tr('☁️ 하늘과 물'), tr('위로는 구름, 아래로는 물이 나뉘어요')],
          [tr('🌱 땅과 풀과 나무'), tr('분수 둘레에 풀꽃과 나무가 자라요')],
          [tr('☀️ 해와 달'), tr('낮과 밤을 비출 빛이 걸렸어요')],
          [tr('🐟 물고기와 새'), tr('물에는 물고기, 하늘에는 새가 날아요')],
          [tr('🐄 들짐승과 사람'), tr('동물들이 모이고, 사람도 함께 있어요')],
        ];
        if (day < 7) banner('story', T`${[tr('첫'), tr('둘'), tr('셋'), tr('넷'), tr('다섯'), tr('여섯')][day - 1]}째 날`, DAYS[day - 1][0], DAYS[day - 1][1], 2400);
        else setEmote(1);
        break;
      }
      case 'gather': {
        const i = NOAH_ANIMALS.findIndex((p) => p === ev.at);
        if (i >= 0 && !followers.includes(i)) {
          followers.push(i);
          const pp = noahV.pairs[i].position;
          chainPos.push([pp.x, pp.z]);
          toast(T`🐾 ${ANIMAL_NAMES[ARK_KINDS[i]]} 한 쌍이 따라와요 (${followers.length}/${NOAH_ANIMALS.length})`, 2000);
        }
        if (followers.length === NOAH_ANIMALS.length) banner('story', tr('노아의 방주'), tr('🐾 일곱 쌍이 다 모였어요'), tr('서쪽 바닷가의 방주로 데려가요.'), 2800);
        break;
      }
      case 'rainbow':
        followers.forEach((i) => noahV.resetPair(i, true));
        followers = [];
        chainPos = [];
        noahV.setRain(false);
        noahV.setRainbow(true);
        break;
      case 'draw':
        carry.add(bucketHeld);
        toast(tr('🪣 물을 길었어요'), 1400);
        break;
      case 'pour':
      case 'wine': {
        const j = CANA_JARS.findIndex((p) => p === ev.at);
        if (j >= 0) canaV.setFilled(j, true);
        if (ev.effect === 'wine' || (ev.kind === 'step' && ev.done === ev.total)) carry.remove(bucketHeld);
        if (ev.effect === 'wine') {
          canaV.setWine(true);
          carry.add(cupHeld);
          banner('story', tr('가나의 혼인잔치'), tr('🍷 물이 포도주가 되었어요'), tr('한 잔 떠서 잔치를 맡은 이에게 가져가요.'));
        }
        break;
      }
      case 'wedding':
        carry.remove(cupHeld);
        canaV.setFeast(true);
        break;
      case 'bandage':
        samV.setStage('bandaged');
        toast(tr('🩹 상처를 씻고 싸맸어요'), 1800);
        break;
      case 'mount':
        samV.setStage('riding');
        toast(tr('🫏 나그네를 나귀에 태웠어요. 천천히 걸어요'), 2400);
        break;
      case 'inn':
        samV.setStage('inn');
        donkeyAt = null;
        break;
      case 'sea-open':
        setSeaPathOpen(true);
        seaV.setOpen(true);
        banner('story', tr('홍해를 건너다'), tr('🌊 바다가 갈라졌어요!'), tr('양옆에 물이 벽처럼 섰어요. 마른 땅을 밟고 건너요.'));
        break;
      case 'sea-close':
        setSeaPathOpen(false);
        seaV.setOpen(false);
        break;
      case 'share': {
        let best = 0;
        BREAD_MATS.forEach(([x, z], i) => {
          if (Math.hypot(x - player.x, z - player.z) < Math.hypot(BREAD_MATS[best][0] - player.x, BREAD_MATS[best][1] - player.z)) best = i;
        });
        breadV.setShared(best, true);
        if (ev.kind === 'step') toast(T`🍞 나눴어요 (${ev.done}/${ev.total}) · 바구니는 그대로 떡 5개, 물고기 2마리`, 2200);
        break;
      }
      case 'baskets':
        breadV.setBaskets(true);
        carry.remove(basketHeld);
        break;
      case 'carry':
        carry.add(sheepV.lost);
        sheepV.lost.position.set(0, 1.55, -0.35);
        sheepV.lost.rotation.set(0, Math.PI / 2, 0);
        sheepV.lost.scale.setScalar(0.62);
        bleat(1);
        banner('story', tr('잃은 양 한 마리'), tr('🐑 찾았다!'), tr('어깨에 메고 우리로 돌아가요.'));
        break;
      case 'fold':
        carry.remove(lanternHeld);
        sheepV.setLostAt('fold');
        break;
      case 'father-run':
        fatherMode = 'run';
        toast(tr('🏮 저 멀리 대문에서 누군가 달려와요'), 2600);
        break;
      case 'embrace':
        fatherMode = 'walk';
        setEmote(1);
        banner('story', tr('돌아온 아들'), tr('🤗 아버지가 꼭 안아 줘요'), tr('"어서 오너라. 잔치를 열자꾸나."'));
        break;
      case 'feast':
        fatherMode = 'feast';
        feastV.visible = true;
        village.lanterns.forEach((_, i) => vview.setLantern(i, true));
        break;
      // 고요한 새벽
      case 'vigil':
        vigil = 'dusk';
        // To the end of the coming night, wherever the clock stands now.
        clockTarget = nextPhase(nextPhase(dayClock, 0, DAY_LENGTH), 0.25, DAY_LENGTH);
        yaw = yawToward([player.x, player.z], TOMB);
        pitch = 0.24;
        break;
      case 'daybreak':
        vigil = null;
        dawnV.setStage('open');
        sound.noise('quake', 2.4);
        window.setTimeout(() => sound.thud(), 2900);
        yaw = yawToward([player.x, player.z], TOMB);
        toast(tr('🌅 사흘째 새벽이에요. 막혀 있던 돌이 굴러가요'), 4200);
        break;
      case 'empty':
        dawnV.setStage('bloom');
        // The sun comes up while the flowers open.
        vigil = 'morning';
        clockTarget = nextPhase(dayClock, 0.31, DAY_LENGTH);
        break;
      // 삭개오
      case 'blocked':
        toast(tr('👀 키 큰 이웃들에 가려 하나도 안 보여요. 저 느티나무라면…'), 3200);
        break;
      case 'climb':
      case 'see':
        bough = ev.kind === 'step' ? ev.done - 1 : null;
        target = null;
        route = [];
        if (ev.effect === 'climb') toast(T`🌳 영차! (${(bough ?? 0) + 1}/3)`, 1000);
        else {
          zacV.setStage('passing');
          yaw = yawToward([BOUGHS[2][0], BOUGHS[2][2]], [22, 606]);
          pitch = 0.42;
          banner('story', tr('삭개오'), tr('🏮 등불 행렬이 보여요!'), tr('환한 빛이 마을 길을 따라 다가와요.'));
        }
        break;
      case 'down':
        bough = null;
        placeAt(16.8, 596.3, [40, 597.5]);
        zacV.setStage('stopped');
        banner('story', tr('삭개오'), tr('"어서 내려오너라"'), tr('"오늘은 네 집에 머물고 싶구나."'));
        break;
      case 'welcome':
        zacV.setStage('home');
        toast(tr('🍚 손님을 맞아 밥상을 차렸어요. 이제 이웃에게 갚을 차례예요'), 2800);
        break;
      case 'repay':
      case 'fourfold': {
        const j = NEIGHBOURS.findIndex((p) => p === ev.at);
        if (j >= 0) zacV.setRepaid(j, true);
        if (ev.kind === 'step') toast(T`🪙 한 닢은 네 닢으로 (${ev.done}/${ev.total})`, 1600);
        break;
      }
      // 물 위를 걷다
      case 'sail':
        waterV.setStage('sea');
        waterSince = playTime;
        gustTold = false;
        banner('story', tr('물 위를 걷다'), tr('✨ 물 위에 빛이 있어요'), tr('불빛을 화면 가운데 두고 걸어요. 눈을 돌리면 가라앉아요.'), 4200);
        break;
      case 'calm':
        sunk = 0;
        waterV.setStage('calm');
        banner('story', tr('물 위를 걷다'), tr('🤝 두려워하지 않아도 돼요'), tr('바람이 멎었어요. 함께 배로 돌아가요.'));
        break;
      case 'ashore':
        break;
      // 요나와 큰 물고기
      case 'storm':
        jonahV.setStage('storm');
        noahV.setRain(true);
        banner('story', tr('요나와 큰 물고기'), tr('⛈️ 폭풍이 몰아쳐요!'), tr('뱃머리 앞으로 커다란 물고기가 떠올라요.'));
        break;
      case 'swallow':
        jonahV.setStage('belly');
        noahV.setRain(false);
        banner('story', tr('요나와 큰 물고기'), tr('🐋 물고기 뱃속'), tr('깜깜하지만 다친 데는 없어요. 등불을 켜 볼까요?'));
        break;
      case 'lamp':
      case 'three-days': {
        const j = BELLY_LAMPS.findIndex((p) => p === ev.at);
        if (j >= 0) jonahV.setLamp(j, true);
        toast(ev.effect === 'three-days' ? tr('🏮 셋째 날. 안쪽에서 따뜻한 빛이 비쳐요') : T`🏮 ${ev.kind === 'step' && ev.done === 2 ? tr('둘째') : tr('첫째')} 날이 지나요`, 2000);
        break;
      }
      case 'spit':
        jonahV.setStage('ashore');
        banner('story', tr('요나와 큰 물고기'), tr('🏖️ 다시 땅을 밟았어요'), tr('물고기가 바닷가에 내려 주고 돌아가요.'));
        break;
      case 'city':
        jonahV.setStage('city');
        break;
      // 씨 뿌리는 사람
      case 'sow':
      case 'sown':
        if (ev.at) sowerV.sow(ev.at);
        if (ev.kind === 'step') toast(SOILS.find((s) => s.at === ev.at)?.fate ?? '', 3400);
        break;
      case 'field':
        sowerV.ripen();
        banner('story', tr('씨 뿌리는 사람'), tr('🌱 부드럽고 깊은 흙이에요'), tr('뿌리가 깊이 내리고, 이삭이 자라요.'), 3000);
        break;
      case 'reap':
      case 'harvest':
        if (ev.at) sowerV.reap(ev.at);
        if (ev.kind === 'step') toast(T`🌾 ${[tr('서른'), tr('예순')][ev.done - 1]} 배! (${ev.done}/${ev.total})`, 1500);
        break;
      // 바벨탑
      case 'brick':
      case 'babble':
        babelV.drop(craneSwing(playTime - craneSince, ev.kind === 'step' && ev.effect === 'brick' ? ev.done - 1 : BABEL_FLOORS - 1), true);
        craneSince = playTime;
        craneReady = playTime + 0.9;
        craneMisses = 0;
        if (ev.effect === 'babble') {
          babelV.scatter();
          banner('story', tr('바벨탑'), tr('🗣️ 서로 말이 안 통해요!'), tr('벽돌을 달라는 말도 못 알아들어 일이 멈췄어요. 말이 통하는 이웃을 찾아봐요.'), 3400);
        } else if (ev.kind === 'step' && ev.done === 3) toast(tr('👂 어? 이웃들 말이 조금 이상하게 들려요'), 2600);
        break;
      case 'scatter':
        setEmote(1);
        break;
      // 요셉의 창고
      case 'stored':
      case 'shared':
        ringYears(ev.effect === 'shared');
        break;
      case 'give':
      case 'reunion':
        if (ev.at) josephV.give(ev.at, ev.effect === 'reunion');
        if (ev.kind === 'step') toast(T`🌾 곡식을 나눠 줬어요 (${ev.done}/${ev.total})`, 1500);
        break;
      // 별을 따라서
      case 'wake':
      case 'news':
        if (ev.at) starV.wake(ev.at);
        if (ev.effect === 'wake') toast([tr('😴 으음… 벌써 아침인가요?'), tr('😲 아니, 하늘이 왜 이렇게 환하죠?')][(ev.kind === 'step' ? ev.done : 1) - 1], 2200);
        else {
          hideToast();
          window.setTimeout(() => story?.key === 'star' && story.step === 1 && starStage('doors'), 2600);
          banner('story', tr('별을 따라서'), tr('✨ 오늘 밤 아기가 태어났대요'), tr('"구유에 누운 아기를 찾아가 봐요!" 목자들이 함께 가요.'), 3600);
        }
        break;
      case 'knock':
      case 'no-room':
        if (ev.at) starV.knock(ev.at);
        if (ev.effect === 'knock') toast([tr('🚪 "우리 집은 손님으로 가득 차서 빈방이 없어요."'), tr('🚪 "아기를 가진 부부가 왔었는데, 여기도 방이 없었어요."')][(ev.kind === 'step' ? ev.done : 1) - 1], 3400);
        else {
          starStage('search');
          hideToast();
          banner('story', tr('별을 따라서'), tr('🌟 "저 큰 별 아래로 가 봐요"'), tr('마을 끝 외양간이래요. 오늘 밤은 지도 없이 별을 보고 걸어요.'), 4200);
        }
        break;
      case 'star':
        starStage('stable');
        banner('story', tr('별을 따라서'), tr('🐄 작은 외양간이에요'), tr('소와 나귀 곁, 구유에 따뜻한 빛이 있어요.'), 3200);
        break;
      case 'days-later':
        starStage('road');
        // One whole day passes over the island.
        clockTarget = nextPhase(dayClock + DAY_LENGTH / 2, 0.86, DAY_LENGTH);
        banner('story', tr('별을 따라서'), tr('🐪 며칠 뒤'), tr('별을 보고 먼 길을 온 사람들이 돌다리를 건너와요. 마을 문에서 맞아 주세요.'), 4200);
        break;
      case 'follow-star':
        starStage('guide');
        toast(tr('🐪 낙타들이 따라와요. 별 아래 외양간으로 가요'), 2600);
        break;
      case 'gift':
      case 'starry':
        if (ev.at) starV.give(ev.at);
        if (ev.effect === 'starry') {
          starStage('end');
          hideToast();
          village.lanterns.forEach((_, i) => vview.setLantern(i, true));
          window.setTimeout(() => toast(coarse ? tr('📷 별이 가득해요. 카메라 버튼으로 기념사진을 남겨 보세요') : tr('📷 별이 가득해요. P를 눌러 기념사진을 남겨 보세요'), 4600), 5400);
        } else if (ev.kind === 'step') toast(T`🎁 선물을 놓았어요 (${ev.done}/${ev.total})`, 1500);
        break;
      // 엘리야와 작은 소리
      case 'bread-rest':
        voiceV.eat();
        toast(tr('🍞 따뜻한 빵과 물. 한숨 자고 나니 다시 걸을 힘이 나요'), 3000);
        break;
      case 'cave':
        listening = newListening();
        target = null;
        route = [];
        // The view comes round to the front (see sceneView); forward now leads to the cave.
        yaw = yawToward([CAVE_FRONT[0] + 1.5, CAVE_FRONT[1] + 7.7], CAVE_FRONT);
        banner('story', tr('엘리야와 작은 소리'), tr('⛰️ 동굴 앞에 섰어요'), tr('무언가 지나가요. 어디에서 말을 걸어올까요?'), 3000);
        break;
      case 'whisper':
        listening = null;
        sound.hush(0);
        banner('story', tr('엘리야와 작은 소리'), tr('🤫 "여기서 무얼 하고 있니?"'), tr('아주 작고 다정한 소리였어요. 산 아래에 함께 걸을 사람이 있대요.'), 4200);
        break;
      case 'mantle':
        carry.remove(cloakHeld);
        voiceV.follow();
        break;
      // 느헤미야의 성벽
      case 'together':
        wallV.gather();
        banner('story', tr('느헤미야의 성벽'), tr('📣 "함께 지어요!"'), tr('이웃들이 한 칸씩 맡으러 달려와요. E를 누르면 돌이 돌아가고, 모양이 맞으면 쏙 들어가요.'), 4200);
        break;
      case 'stone':
      case 'mock':
      case 'rampart': {
        placeStone(ev.at);
        const n = WALL_GAPS.findIndex((p) => p === ev.at);
        if (ev.effect === 'stone') toast([tr('🪨 금세공인네 칸이 메워졌어요'), tr('🪨 향료 장수네 칸이 메워졌어요'), tr('🪨 딸들과 함께 온 아버지네 칸이 메워졌어요'), tr('🪨 장사꾼들 칸이 메워졌어요')][n] ?? '', 2200);
        else if (ev.effect === 'mock') {
          wallV.setMockers(true);
          clockTarget = nextPhase(dayClock, 0.71, DAY_LENGTH);
          banner('story', tr('느헤미야의 성벽'), tr('😏 "여우만 올라가도 무너지겠네!"'), tr('성문 밖에서 비웃는 소리가 들려요. 다투는 대신 파수꾼을 세우고 계속 지어요.'), 4200);
        } else banner('story', tr('느헤미야의 성벽'), tr('🪨 빈틈이 모두 메워졌어요'), tr('이제 성문에 문짝을 달 차례예요.'), 3000);
        break;
      }
      case 'watch':
      case 'watched': {
        const i = WATCH_FIRES.findIndex((p) => p === ev.at);
        if (i >= 0) wallV.light(i);
        if (ev.effect === 'watched') {
          wallV.setMockers(false);
          toast(tr('🔥 절반은 지키고 절반은 지어요. 비웃던 사람들도 돌아갔어요'), 3200);
        } else toast(tr('🔥 파수꾼이 불을 밝혔어요'), 1500);
        break;
      }
      case 'door':
      case 'fifty-two': {
        const i = GATE_POSTS.findIndex((p) => p === ev.at);
        if (i >= 0) wallV.hang(i);
        sound.thud();
        if (ev.effect === 'fifty-two') {
          clockTarget = nextPhase(dayClock, 0.3, DAY_LENGTH);
          wallV.cheer();
          setEmote(1);
        } else toast(tr('🚪 문짝 하나를 달았어요. 하나 남았어요'), 1800);
        break;
      }
      // 다윗의 수금
      case 'harp':
        harpV.take();
        carry.add(harpHeld);
        toast(tr('🎵 수금을 챙겼어요. 앞쪽 정자에 왕이 앉아 있어요'), 2800);
        break;
      case 'song':
        harpV.setSongs(ev.kind === 'step' ? ev.done : 1);
        toast(ev.kind === 'step' && ev.done === 1 ? tr('🏮 등불 하나가 켜졌어요. 왕이 귀를 기울여요') : tr('🏮 어둠이 옅어져요. 왕이 고개를 들어요'), 2600);
        break;
      case 'peace':
        harpV.setSongs(3);
        harp.close();
        canvas.focus();
        banner('story', tr('다윗의 수금'), tr('🏮 정자가 환해졌어요'), tr('"네 노래를 들으니 마음이 놓이는구나."'), 3600);
        break;
      case 'bow':
        harpV.bow();
        setEmote(1);
        break;
      default:
        if (spring.owns(ev.key)) spring.apply(ev);
    }
    if (ev.kind === 'step' && story && c.extra) enterZone(c, currentStep(story).zone ?? null, c.ashore);
    if (ev.kind === 'done') {
      if (!storyDone.includes(ev.key)) storyDone.push(ev.key);
      save(STORY_KEY, storyDone);
      endStory(true);
      banner('ok', T`${chapterLabel(c)} 끝 · 모티브: ${c.motif}`, `${c.emoji} ${c.title}`, c.outro, 5200);
      window.portalBeacon?.trackAction();
      const wait = ev.key === 'star' ? 10400 : 5400;
      pointToNext();
      if (SCENES.every((s) => storyDone.includes(s.key))) window.setTimeout(() => toast(tr('📖 처음 이레부터 새 하늘과 새 땅까지 모두 걸었어요. 함께 걸어 줘서 고마워요!'), 6000), wait);
      else if (next?.kind === 'project') {
        const { key, link } = next;
        window.setTimeout(() => {
          if (next?.key === key && !story && !tale && !mission) toast(`${building(key).emoji} ${link}`, 5000);
        }, wait);
      }
    }
  }
  /** Whether E works right now, or whether what the step waits for has happened; undefined when it does not matter. */
  function storyOk(): boolean | undefined {
    if (!story) return undefined;
    const { key, step } = story;
    if (key === 'babel' && step === 0) return craneGood();
    if (key === 'joseph' && step < 2) return plan(step === 1).end === 'ok';
    if (key === 'elijah' && step === 2) return !!listening && heard(listening);
    if (key === 'david' && step === 1) return sung;
    // The garden: the night has to pass, then the stone has to lie aside.
    if (key === 'dawn' && step > 0) return step === 1 ? clockTarget === null : storyTime - story.since > 3.4;
    if (spring.owns(key)) return spring.ok(story);
    const gap = gapInReach();
    return gap === null ? undefined : stoneFits(GAP_STONES[gap], turns[gap] + 1);
  }
  /** The bar in the story line: a dot between too little and too much, with the good part in green. */
  function drawMeter(): void {
    const el = $('run-m');
    if (!el) return;
    const m = story && spring.meter(story);
    el.hidden = !m;
    if (!m) return;
    const [bar, dot] = [el.children[1] as HTMLElement, el.children[1].children[1] as HTMLElement];
    const good = bar.children[0] as HTMLElement;
    good.style.left = `${m.from * 100}%`;
    good.style.width = `${(m.to - m.from) * 100}%`;
    dot.style.left = `${m.at * 100}%`;
    el.classList.toggle('off', !m.ok);
    if (el.children[0].textContent !== m.ends[0]) {
      el.children[0].textContent = m.ends[0];
      el.children[2].textContent = m.ends[1];
    }
  }
  function tickStory(act = false): void {
    if (!story) return;
    const ev = updateStory(story, player.x, player.z, storyTime, { act, father: spring.moving(story) ?? father, ok: storyOk() });
    if (ev) applyStory(ev);
    if (!story) return;
    const p = $('run-p');
    if (p) p.textContent = storyHint();
    drawMeter();
    const t = $('run-t');
    if (t) {
      const s = storyTime - story.startedAt;
      t.textContent = `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    }
    if (story.key === 'sheep' && story.step === 0 && playTime > bleatAt) {
      const w = warmth(Math.hypot(LOST_SHEEP[0] - player.x, LOST_SHEEP[1] - player.z));
      bleatAt = playTime + 2.6 - w * 1.4;
      if (w > 0.15) bleat(w * w);
    }
  }

  /** One long night in the garden, slower than the clock runs forward elsewhere. */
  function tickVigil(): void {
    if (vigil !== 'dusk' || daylight(dayClock).night < 0.98) return;
    vigil = 'night';
    toast(tr('🌙 깊은 밤이에요. 아무 소리도 들리지 않아요'), 3600);
  }
  /** The brick swings on; the camera turns to the tower once, when the walker comes to the crane. */
  function tickTower(): void {
    tickYears();
    if (story?.key !== 'babel' || story.step > 0) return;
    babelV.aim(craneOff(), craneGood());
    if (!towerSeen && Math.hypot(player.x - BABEL_SPOT[0], player.z - BABEL_SPOT[1]) < 3) {
      towerSeen = true;
      yaw = yawToward(BABEL_SPOT, BABEL);
    }
  }
  /** What the builders say: clear at first, mixed up more with every floor, then a greeting each. */
  const SHOUTS = [tr('벽돌 좀 주세요!'), tr('더 높이 올려요!'), tr('여기로 가져와요!')];
  function renderSpeech(): void {
    const key = story?.key ?? linger?.key;
    const said = key ? spring.says(key) : [];
    spoken.forEach((el, i) => {
      const s = said[i];
      const p = s ? project(...s.at, 45) : null;
      el.style.display = p ? '' : 'none';
      if (!p) return;
      if (el.textContent !== s.text) el.textContent = s.text;
      el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -100%)`;
    });
    speech.forEach((el, i) => {
      const h = babelV.speakers[i];
      const p = key === 'babel' ? project(h.x, h.y, h.z, 60) : null;
      el.style.display = p ? '' : 'none';
      if (!p) return;
      const building = story?.key === 'babel' && story.step === 0;
      const text = building ? babble(SHOUTS[i], story!.done.size / BABEL_FLOORS) : GROUPS[i].hello;
      if (el.textContent !== text) el.textContent = text;
      // Two of them work side by side: lift the third line so the words do not cover each other.
      el.style.transform = `translate(${p[0]}px, ${p[1] - (building && i === 2 ? 34 : 0)}px) translate(-50%, -100%)`;
    });
  }

  /**
   * On the water: the wind turns the view, looking away from the light sinks the walker, and when
   * it gets too deep a hand pulls him out next to the boat. Nothing to lose, just try again.
   */
  function tickWater(dt: number): void {
    if (story?.key !== 'water' || story.step !== 1) return;
    const me: [number, number] = [player.x, player.z];
    const since = playTime - waterSince;
    const wind = reduceMotion ? 0 : gustPush(since);
    yaw += wind * dt;
    if (wind && !gustTold) {
      gustTold = true;
      toast(coarse ? tr('💨 바람이 불어요! 화면을 끌어 불빛을 다시 봐요') : tr('💨 바람이 불어요! 마우스로 끌어 불빛을 다시 봐요'), 3000);
    }
    sunk = sinkStep(sunk, gazeAngle(yaw, me, SEA_LIGHT), dt, coarse ? 1.05 : GAZE_LIMIT);
    if (sunk >= 1) {
      sunk = 0;
      waterSince = playTime;
      placeAt(...ZONES.water.spawn, SEA_LIGHT);
      toast(tr('🤝 손을 내밀어 건져 주었어요. 불빛을 보며 다시 걸어 봐요'), 3400);
    }
  }

  /* -------------------------------------------------------------- input */
  const KEYMAP: Record<string, string> = {
    KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'q', KeyZ: 'q', KeyC: 'c',
  };
  addEventListener('keydown', (e) => {
    if ($('intro').hidden === false || room.busy || photoRoom.open || raceRoom.open || posing !== null) return;
    if ((e.target as HTMLElement).closest('input, textarea, summary, a, button') && e.code !== 'Escape') {
      if (e.code === 'Space' || e.code === 'Enter') return;
    }
    if (!$('bigmap').hidden && e.code !== 'KeyM' && e.code !== 'Escape') return;
    // On the race course only the handlebar, the horn, again (R) and stop (Esc).
    if (racing && !KEYMAP[e.code] && e.code !== 'KeyH') {
      if (e.code === 'KeyR' && !e.repeat && racing.phase !== 'wait') void beginRace();
      else if (e.code === 'Escape') quitRace();
      else if (e.code === 'Space') e.preventDefault();
      return;
    }
    const string = harp.shown || ropes.shown ? /^(?:Digit|Numpad)([1-4])$/.exec(e.code) : null;
    if (string) {
      if (!e.repeat) (ropes.shown ? ropes : harp).press(Number(string[1]) - 1);
      return;
    }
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
    } else if (e.code === 'KeyP' && !e.repeat) {
      startPhoto();
    } else if (e.code === 'KeyM' && !e.repeat) {
      toggleBigMap();
    } else if (e.code === 'KeyR' && !e.repeat) {
      runToggle = !runToggle;
      $('btn-run').setAttribute('aria-pressed', String(runToggle));
      toast(runToggle ? tr('🏃 달리기 켜짐') : tr('🚶 걷기'), 1200);
    } else if (e.code === 'Enter' && current) {
      ($('card').querySelector('[data-open]') as HTMLAnchorElement | null)?.click();
    } else if (e.code === 'Escape') {
      demoMenu.open = false;
      if (!$('bigmap').hidden) toggleBigMap(false);
      if (talking) closeTalk();
      if (harp.shown) harp.close();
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
    document.querySelector('.intro-keys')!.innerHTML = [tr('왼쪽 원으로 이동'), tr('노란 버튼: 타기·대화'), tr('끌어서 시점'), tr('지도 눌러 크게')].map((s) => `<li>${s}</li>`).join('');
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
    g.lineJoin = 'round';
    const line = (pts: readonly [number, number][]) => {
      g.beginPath();
      for (const [x, z] of pts) g.lineTo(mx(x), mz(z));
      g.stroke();
    };
    for (const w of WALKS) if (!w.street) line(w.pts);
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
    // The story road in gold, over everything it runs along.
    g.strokeStyle = '#e0a11b';
    g.lineWidth = 2 * MAP_S;
    g.setLineDash([4 * MAP_S, 4 * MAP_S]);
    for (const pts of roadLines(village.lanes)) line(pts);
    g.setLineDash([]);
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
    if (story) {
      const t = storyPin();
      if (!t) return null;
      // The sea path is its own crossing: no detour over the bridge.
      return { pts: story.key === 'sea' ? [t] : story.key === 'star' && story.step > 3 ? starRoute([player.x, player.z], t) : waypointsTo(t[0], t[1]), label: '' };
    }
    if (destination) {
      if (target) return { pts: [target, ...route], label: destination.label };
      return { pts: waypointsTo(destination.x, destination.z), label: destination.label };
    }
    const g = taleTarget() ?? guideTarget();
    return g && { pts: waypointsTo(g[0], g[1]), label: '' };
  }

  /** Tonight there is no map: a small night sky in its place. */
  function drawNightMap(): void {
    const W = mini.width;
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.fillStyle = '#1b2140';
    mctx.fillRect(0, 0, W, W);
    mctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    for (let i = 0; i < 34; i++) mctx.fillRect(((i * 73) % 97) / 97 * W, ((i * 41) % 89) / 89 * W, i % 5 ? 2 : 4, i % 5 ? 2 : 4);
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.fillStyle = '#ffffff';
    mctx.font = `${Math.round(W * 0.28)}px sans-serif`;
    mctx.fillText('🌟', W / 2, W * 0.44);
    mctx.font = `bold ${Math.round(W * 0.075)}px sans-serif`;
    mctx.fillText(tr('별을 보고 걸어요'), W / 2, W * 0.7);
  }
  /** The neighbourhood missing from the map until the story puts it back. */
  function drawGap(g: CanvasRenderingContext2D, x: number, y: number, size: number): void {
    g.fillStyle = '#fafaf9';
    g.fillRect(x, y, size, size);
    g.lineWidth = size * 0.05;
    g.strokeStyle = '#ea580c';
    g.setLineDash([size * 0.12, size * 0.08]);
    g.strokeRect(x, y, size, size);
    g.setLineDash([]);
  }
  function drawMinimap(): void {
    $('map-n').hidden = byStar();
    if (byStar()) return drawNightMap();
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
    if (tale === 'atlas') drawGap(mctx, (PIECE.x - MAP_X0) * MAP_S, (PIECE.z - MAP_Z0) * MAP_S, PIECE.size * MAP_S);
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
    if (!mission && !story && playShown()) for (const m of MISSIONS) if (Math.hypot(m.start[0] - player.x, m.start[1] - player.z) < MINI_R * 1.6) badge(clampRim(toMini(...m.start), 18), '#eab308', m.emoji, 13);
    if (!story && !mission && !tale && next) {
      // The next stop is always on the map, on the rim when it is farther off.
      const at = clampRim(toMini(...stopSpot(next)), 18);
      if (next.kind === 'story') badge(at, '#7c3aed', chapterDef(next.key).emoji, 13);
    }
    if (story?.key === 'home' && fatherMode !== 'wait') badge(clampRim(toMini(...father), 14), '#78716c', '🏠', 10);
    for (const l of LANDMARKS) badge(clampRim(toMini(l.x, l.z), 20), visited.has(l.key) ? '#059669' : '#4f46e5', String(l.no));
    if (playShown() && Math.hypot(DEPOT.x - player.x, DEPOT.z - player.z) < MINI_R) badge(clampRim(toMini(DEPOT.x, DEPOT.z), 18), '#0d9488', '🛵', 13);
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
    if (tale === 'atlas') drawGap(bctx, ...toBig(PIECE.x, PIECE.z), PIECE.size * BIG_K);
    bctx.font = '700 16px Pretendard, sans-serif';
    bctx.textAlign = 'center';
    bctx.fillStyle = 'rgba(24, 24, 27, 0.75)';
    const [vx, vz] = toBig(HANOK.x + 95, HANOK.z - 150);
    bctx.fillText(tr('🏯 한옥 마을'), vx, vz);
    const [bx, bz] = toBig(BRIDGE.x + 30, (BRIDGE.z0 + BRIDGE.z1) / 2);
    bctx.fillText(tr('돌다리'), bx, bz);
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
    // Every story is a small dot; only the next one stands out.
    for (const c of SCENES) dot(toBig(...c.start), storyDone.includes(c.key) ? '#6ee7b7' : '#c4b5fd', '', 7);
    if (playShown()) for (const m of MISSIONS) dot(toBig(...m.start), '#eab308', m.emoji, 15);
    for (const l of LANDMARKS) dot(toBig(l.x, l.z), visited.has(l.key) ? '#059669' : '#4f46e5', String(l.no), 15);
    if (playShown()) dot(toBig(DEPOT.x, DEPOT.z), '#0d9488', '🛵', 13);
    if (next?.kind === 'story') dot(toBig(...stopSpot(next)), '#7c3aed', chapterDef(next.key).emoji, 17);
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
    if (open && byStar()) return toast(tr('🌟 오늘 밤은 지도 없이 별을 보고 걸어요'), 2200);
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
    // The marker nearest to the finger: along the shore stories and buildings stand close together.
    const away = (x: number, z: number) => {
      const [bx, bz] = toBig(x, z);
      return Math.hypot(cx - bx, cz - bz);
    };
    const chapter = story ? null : [...SCENES].sort((a, b) => away(...a.start) - away(...b.start))[0];
    const project = [...LANDMARKS].sort((a, b) => away(a.x, a.z) - away(b.x, b.z))[0];
    const chapterAway = chapter ? away(...chapter.start) : Infinity;
    if (away(project.x, project.z) < Math.min(22, chapterAway)) return goTo(project.key);
    const [dx, dz] = toBig(DEPOT.x, DEPOT.z);
    if (playShown() && Math.hypot(cx - dx, cz - dz) < 16) return walkToPoint(DEPOT.door[0], DEPOT.door[1], tr('🛵 배달 본부'));
    if (playShown() && !mission)
      for (const m of MISSIONS) {
        const [x, z] = toBig(...m.start);
        if (Math.hypot(cx - x, cz - z) < 22) return walkToPoint(m.start[0], m.start[1], `${m.emoji} ${m.title}`);
      }
    if (chapter && chapterAway < (next?.key === chapter.key ? 22 : 14)) return goToStop({ kind: 'story', key: chapter.key });
    const wx = cx / BIG_K + MAP_X0;
    const wz = cz / BIG_K + MAP_Z0;
    if (!blocked(wx, wz, colliders)) walkToPoint(wx, wz, tr('📍 고른 곳'));
  });

  /* ------------------------------------------------------------- sky */
  const DAY_SKY = new THREE.Color('#d4eaf7');
  const DUSK_SKY = new THREE.Color('#f7c59f');
  const NIGHT_SKY = new THREE.Color('#1b2140');
  const sky = new THREE.Color();
  const seaMat = sea.material as THREE.MeshPhongMaterial;
  const SEA_DAY = new THREE.Color('#7cc6e2');
  const SEA_NIGHT = new THREE.Color('#1e3a5f');
  const STORM_SKY = new THREE.Color('#4b5563');
  let lastSky = '';
  function applyDaylight(dt: number): number {
    const d = daylight(dayClock);
    sky.copy(DAY_SKY).lerp(DUSK_SKY, d.dusk * 0.85).lerp(NIGHT_SKY, d.night).lerp(STORM_SKY, gloom * 0.8 * (1 - d.night));
    (scene.background as THREE.Color).copy(sky);
    (scene.fog as THREE.Fog).color.copy(sky);
    sun.intensity = 0.15 + 2.3 * d.sun * (1 - 0.65 * gloom);
    sun.color.set('#fff6e8').lerp(new THREE.Color('#ffb070'), d.dusk);
    hemi.intensity = 0.5 + 1.4 * d.sun * (1 - 0.35 * gloom);
    hemi.color.set('#ffffff').lerp(new THREE.Color('#7d8ad6'), d.night);
    hemi.groundColor.set('#a9c99a').lerp(new THREE.Color('#2b3350'), d.night);
    seaMat.color.copy(SEA_DAY).lerp(SEA_NIGHT, d.night);
    // In the garden's night every lamp of the village is out.
    const dark = story?.key === 'dawn' && story.step < 2;
    vview.setNight(dark ? 0 : d.night);
    // The star of Christmas is followed in the dark, so the city keeps its windows closed that night.
    windows.update(byStar() || dark ? 0 : d.night, powered, dt);
    // The lamps south of the campus hang on the line of the tile factory.
    lamps.setNight(d.night * windows.power('api'));
    for (const v of scooterViews) v.setHeadlight(d.night);
    const label = d.night > 0.5 ? tr('🌙 밤') : d.dusk > 0.4 ? (d.phase < 0.5 ? tr('🌅 새벽') : tr('🌇 노을')) : tr('☀️ 낮');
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
  addEventListener('resize', () => {
    resize();
    // Resizing wipes the canvas, and nothing redraws it while a try is open.
    if (room.busy || photoRoom.open || raceRoom.open) renderer.render(scene, camera);
  });
  resize();

  const camPos = new THREE.Vector3();
  const look = new THREE.Vector3();
  const tmp = new THREE.Vector3();
  let first = true;
  let miniClock = 0;
  let nightNow = 0;
  const clock = new THREE.Clock();
  // People this far away are a dozen pixels tall at most; past it they are not drawn or animated.
  viewer.far = lowPower ? 95 : 150;

  const camRay = new THREE.Raycaster();
  const occluders: THREE.Object3D[] = [];
  scene.traverse((o) => {
    if (['buildings', 'landmark', 'houses', 'gate', 'pavilion', 'belly'].includes(o.name)) occluders.push(o);
  });
  function placeCamera(dt: number): void {
    // In a photo the walker stands low in the picture, with the place above; most of all on a tall one.
    const air = posing === null ? 0 : camera.aspect < 0.8 ? 1.7 : 0.7;
    // Closer up in the tree and inside the fish, so the scene is not hidden behind the camera.
    craneView += ((atCrane() ? 1 : 0) - craneView) * (reduceMotion ? 1 : Math.min(1, dt * 2.5));
    const d = posing !== null ? 7.5 : craneView > 0.01 ? dist + (Math.max(dist, 21) - dist) * craneView : riding !== null ? Math.max(dist, 16) : bough !== null ? Math.min(dist, 9) : storyZone() === 'belly' ? Math.min(dist, 11) : dist;
    const low = pitch + (Math.min(pitch, 0.05) - pitch) * starLook;
    const pt = posing !== null ? 0.14 : riding !== null ? Math.min(low, 0.32) : low + (Math.min(pitch, 0.12) - low) * craneView;
    // Looking for the star, the view goes up from the road to the sky.
    starLook += ((byStar() && posing === null ? 1 : 0) - starLook) * (reduceMotion ? 1 : Math.min(1, dt * 2));
    const lift = craneView * (2.4 + craneFloor() * 0.75) + starLook * 2.6;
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
    look.lerp(tmp.set(player.x, player.y + 1.6 + lift + air, player.z), first ? 1 : 1 - Math.exp(-dt * 14));
    camera.position.copy(camPos);
    const view = sceneView();
    if (view) {
      fixed = view;
      // Long enough to see the stone slide in after its last turn.
      fixedFor = playTime + 1.3;
    }
    const go = fixed && (view || (playTime < fixedFor && atWall())) ? 1 : 0;
    fixedView += (go - fixedView) * (reduceMotion ? 1 : Math.min(1, dt * 3.5));
    if (fixed && fixedView > 0.002) {
      camera.position.lerp(tmp.set(...fixed.eye), fixedView);
      camera.lookAt(tmp.set(...fixed.at).sub(look).multiplyScalar(fixedView).add(look));
    } else camera.lookAt(look);
    const jolt = voiceV.shake();
    if (jolt > 0.01) camera.position.add(tmp.set(Math.sin(playTime * 43) * 0.16 * jolt, Math.sin(playTime * 57) * 0.2 * jolt, Math.cos(playTime * 39) * 0.16 * jolt));
    first = false;
  }

  function project(x: number, y: number, z: number, maxD: number): [number, number] | null {
    tmp.set(x, y, z);
    const d = tmp.distanceTo(camera.position);
    tmp.project(camera);
    if (!(tmp.z < 1 && d < maxD && Math.abs(tmp.x) < 1.1 && Math.abs(tmp.y) < 1.1)) return null;
    return [((tmp.x + 1) / 2) * canvas.clientWidth, ((1 - tmp.y) / 2) * canvas.clientHeight];
  }

  /** Too bright to see: only a small round around the walker stays clear. */
  const glareEl = $('glare');
  function renderGlare(): void {
    const k = spring.glare?.() ?? 0;
    glareEl.hidden = k < 0.01;
    $('stage').classList.toggle('glared', k > 0.5);
    if (glareEl.hidden) return;
    const at = project(player.x, player.y + 1.4, player.z, 99);
    glareEl.style.opacity = String(Math.min(1, k));
    if (at) glareEl.style.setProperty('--at', `${at[0].toFixed(0)}px ${at[1].toFixed(0)}px`);
  }

  let lastPrompt = '';
  function frame(): void {
    const rawDt = clock.getDelta();
    if (room.busy || photoRoom.open || raceRoom.open) {
      requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.05, rawDt);
    const t = clock.elapsedTime;
    playTime += dt;
    const storyDt = Math.min(0.5, rawDt);
    storyTime += storyDt;
    // Day clock; fast-forward toward dusk when the lantern mission needs it.
    if (clockTarget !== null) {
      // Real time, not the capped frame step, so dusk comes in about 4 s even on slow devices.
      dayClock = Math.min(clockTarget, dayClock + Math.min(1, rawDt) * DAY_LENGTH * (vigil === 'morning' ? 0.018 : vigil ? 0.05 : 0.12));
      if (dayClock >= clockTarget) clockTarget = null;
    } else if (!reduceMotion && !holdNight() && !holdDusk()) dayClock += dt;
    gloom += ((story?.key === 'jonah' && storyZone() === 'ship' ? 1 : (spring.gloom?.() ?? 0)) - gloom) * Math.min(1, dt * 1.5);
    nightNow = applyDaylight(storyDt);

    if (keys.has('q')) yaw += dt * 1.8;
    if (keys.has('c')) yaw -= dt * 1.8;
    const still = posing !== null ? 0 : 1;
    const fwd = still * ((keys.has('f') ? 1 : 0) - (keys.has('b') ? 1 : 0) + joy.y);
    const right = still * ((keys.has('r') ? 1 : 0) - (keys.has('l') ? 1 : 0) + joy.x);

    spring.steer?.(Math.max(-1, Math.min(1, right)));
    const perch = story && riding === null ? spring.perch?.(story) : null;

    let speed = 0;
    if (racing) {
      tickRace(Math.max(-1, Math.min(1, fwd)), Math.max(-1, Math.min(1, right)));
      const s = scooters[RACE_BIKE];
      speed = Math.abs(s.speed);
      steerNow += (right - steerNow) * Math.min(1, dt * 8);
      // Behind the scooter, also at the start; in real time, so slow devices see the road too.
      if (!dragging && !keys.has('q') && !keys.has('c')) {
        const want = s.heading + Math.PI;
        yaw += Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw)) * Math.min(1, storyDt * 4);
      }
    } else if (riding !== null) {
      const s = driveStep(scooters[riding], { throttle: Math.max(-1, Math.min(1, fwd)), steer: Math.max(-1, Math.min(1, right)), brake: false }, dt, colliders);
      scooters[riding] = s;
      if (s.bumped && Math.abs(s.speed) > 2) toast(tr('쿵! 💥'), 700);
      player = { ...player, x: s.x, z: s.z, y: s.y, heading: s.heading, moving: Math.abs(s.speed) > 0.2, grounded: true, vy: 0 };
      speed = Math.abs(s.speed);
      steerNow += (right - steerNow) * Math.min(1, dt * 8);
      // Camera swings in behind the scooter unless the visitor is dragging.
      if (!dragging && !keys.has('q') && !keys.has('c') && Math.abs(s.speed) > 1) {
        const want = s.heading + Math.PI;
        const diff = Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw));
        yaw += diff * Math.min(1, dt * 2.5);
      }
    } else if (perch) {
      const k = first ? 1 : 1 - Math.exp(-dt * 9);
      player = { ...player, x: player.x + (perch.x - player.x) * k, z: player.z + (perch.z - player.z) * k, y: player.y + (perch.y - player.y) * k, vy: 0, grounded: true, moving: false, heading: perch.heading };
      jumpQueued = false;
      target = null;
    } else if (bough !== null) {
      // Up in the tree: hop to the bough and stay until E takes the walker down.
      const [bx, up, bz] = BOUGHS[bough];
      const k = 1 - Math.exp(-dt * 9);
      const y = heightAt(TREE_FOOT[0], TREE_FOOT[1]) + up;
      player = { ...player, x: player.x + (bx - player.x) * k, z: player.z + (bz - player.z) * k, y: player.y + (y - player.y) * k, vy: 0, grounded: true, moving: false };
      if (bough === 2) player.heading = 0.35;
      jumpQueued = false;
      target = null;
    } else {
      const run = runToggle || keys.has('shift') || Math.hypot(joy.x, joy.y) > 0.95;
      let [vx, vz] = inputVelocity({ forward: fwd, right, run, jump: false, yaw });
      if (vx === 0 && vz === 0 && target) {
        const v = steerTo(player, target, run || autoRun);
        if (v) [vx, vz] = v;
        else target = route.shift() ?? null;
      }
      const stride = story ? spring.stride(story, run) : null;
      if (stride !== null && Math.hypot(vx, vz) > stride) {
        const k = stride / Math.hypot(vx, vz);
        vx *= k;
        vz *= k;
      }
      if (sunk > 0) {
        vx *= 1 - 0.7 * sunk;
        vz *= 1 - 0.7 * sunk;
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
    if (posing !== null && riding === null) player.heading = yaw;
    if (emote && playTime > emoteUntil) emote = 0;
    if (player.grounded && !wasGrounded) landedAt = t;
    wasGrounded = player.grounded;

    // Avatar and scooters.
    const ride = riding !== null ? scooters[riding] : null;
    avatar.position.set(player.x, player.y + (ride ? 0.55 : 0) - sunk * 1.5, player.z);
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

    viewer.x = player.x;
    viewer.z = player.z;
    // Villagers: idle, and turn to face whoever talks to them.
    NPCS.forEach((n, i) => {
      const c = npcViews[i];
      if (tale && i === ROBOT) {
        // Keeps to the walker's side, so it never stands between them and the view.
        const [ox, oz] = [c.position.x, c.position.z];
        const [sx, sz] = [player.x + Math.cos(yaw) * 2.2, player.z - Math.sin(yaw) * 2.2];
        const gap = Math.hypot(sx - ox, sz - oz);
        const k = gap > 15 ? 1 : gap < 0.4 ? 0 : 1 - Math.exp(-dt * 5);
        const [x, z] = [ox + (sx - ox) * k, oz + (sz - oz) * k];
        const moved = Math.hypot(x - ox, z - oz);
        c.position.set(x, heightAt(x, z), z);
        const face = moved > 1e-3 && moved < 5 ? Math.atan2(x - ox, z - oz) : Math.atan2(player.x - x, player.z - z);
        c.rotation.y += Math.atan2(Math.sin(face - c.rotation.y), Math.cos(face - c.rotation.y)) * Math.min(1, dt * 8);
        c.animate(t, { speed: moved > 1e-3 && moved < 5 ? moved / Math.max(dt, 1e-3) : 0, grounded: true, emote: 0, riding: false, landed: 9 });
        return;
      }
      const near = Math.hypot(player.x - n.x, player.z - n.z) < 6;
      const want = near ? Math.atan2(player.x - n.x, player.z - n.z) : n.heading;
      const d = Math.atan2(Math.sin(want - c.rotation.y), Math.cos(want - c.rotation.y));
      c.rotation.y += d * Math.min(1, dt * 4);
      c.animate(t + i * 1.7, { speed: 0, grounded: true, emote: talking?.npc === n ? 1 : 0, riding: false, landed: 9 });
    });
    if (talking && Math.hypot(player.x - talking.npc.x, player.z - talking.npc.z) > NPC_REACH + 2) closeTalk();

    // Coins.
    const got = racing ? [] : coinsInReach(coins, coinsTaken, player.x, player.z);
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
      if (coinsTaken.size >= COIN_COUNT) banner('ok', 'COLLECTION', tr('🪙 엽전 30개 완성!'), tr('섬 구석구석을 다 돌아봤네요. 고마워요!'));
      else toast(T`🪙 엽전 ${coinsTaken.size}/${COIN_COUNT}`, 900);
    }

    tickMission();
    tickStory();
    tickWater(dt);
    tickTower();
    tickVigil();
    tickStar(storyDt);
    tickVoice(storyDt);
    tickWall();
    tickHarp();
    spring.tick(story, [player.x, player.z], storyDt);
    coinView.update(t, coinsTaken);
    markers.visible = !story;
    markers.update(t, mission?.key ?? (story ? 'delivery' : null));
    shapes.update(t, mission?.key === 'errors' ? mission.done : best.errors ? new Set([0, 1, 2, 3, 4]) : new Set(), mission?.key === 'errors');
    const next = racing ? RACE_GOAL : mission ? nextTarget(mission, village, player.x, player.z) : (storyPin() ?? taleTarget() ?? guideTarget());
    pin.place(next?.[0] ?? 0, next?.[1] ?? 0, !!next && mission?.key !== 'errors', t);

    // Story scenes.
    tickNext();
    feastV.visible = fatherMode === 'feast' || storyDone.includes('home');
    storyMk.update(t, story || tale || mission ? new Set() : shownStories());
    seaV.update(t, dt);
    creationV.update(t);
    canaV.update(t);
    noahV.update(t, dt, avatar.position);
    if (followers.length) {
      chainPos = followChain(chainPos, [player.x, player.z], 2.6);
      followers.forEach((pi, k) => {
        const pair = noahV.pairs[pi];
        const [x, z] = chainPos[k];
        const mv = Math.hypot(x - pair.position.x, z - pair.position.z);
        if (mv > 1e-3) pair.rotation.y = Math.atan2(x - pair.position.x, z - pair.position.z);
        pair.position.set(x, heightAt(x, z), z);
        pair.animals.forEach((a) => a.animate(t, mv / Math.max(dt, 1e-3) / 4));
      });
    }
    noahV.pairs.forEach((pair, i) => {
      if (!followers.includes(i)) pair.animals.forEach((a) => a.animate(t, 0));
    });
    if (story?.key === 'samaritan' && donkeyAt) {
      const before = donkeyAt;
      donkeyAt = followChain([donkeyAt], [player.x, player.z], 2.2)[0];
      const mv = Math.hypot(donkeyAt[0] - before[0], donkeyAt[1] - before[1]);
      if (mv > 1e-3) donkeyHeading = Math.atan2(donkeyAt[0] - before[0], donkeyAt[1] - before[1]);
      samV.update(t, donkeyAt, donkeyHeading, mv / Math.max(dt, 1e-3) / 4);
    } else samV.update(t, null, 0, 0);
    if (linger && playTime > linger.until) {
      settleScene(linger.key, true);
      linger = null;
    }
    const thin = bough !== null ? 0.12 : story?.key === 'zacchaeus' && story.step >= 3 ? 0.3 : 1;
    for (const m of treeLeaf) {
      m.opacity += (thin - m.opacity) * Math.min(1, dt * 6);
      const see = m.opacity < 0.98;
      if (m.transparent !== see) {
        m.transparent = see;
        m.depthWrite = !see;
        m.needsUpdate = true;
      }
    }
    zacV.update(t, dt);
    waterV.update(t, dt, avatar.position, sunk);
    jonahV.update(t, dt);
    // In real time too, so what grows or walks is done when the wait is over.
    sowerV.update(t, storyDt);
    babelV.update(t, storyDt);
    josephV.update(t, storyDt);
    starV.update(t, storyDt, { me: [player.x, player.z], eye: camera.position, night: nightNow });
    voiceV.update(t, storyDt, { me: [player.x, player.z], listening });
    wallV.update(t, storyDt, [player.x, player.z]);
    harpV.update(t, storyDt);
    dawnV.update(t, storyDt, story?.key === 'dawn' ? nightNow : 0);
    roadV.update(storyDt, nightNow);
    spring.update(t, storyDt, [player.x, player.z]);
    breadV.update(t);
    sheepV.update(t);
    const fatherShown = story?.key === 'home' || fatherMode === 'feast';
    fatherV.visible = fatherShown;
    if (fatherShown) {
      const before = father;
      let fs = 0;
      // Real time, like the dusk fast-forward: he reaches the bridge in ~7 s on any device.
      const fdt = Math.min(0.5, rawDt);
      if (fatherMode === 'run') father = updateFather(father, [player.x, player.z], fdt);
      else if (fatherMode === 'walk' && Math.hypot(father[0] - player.x, father[1] - player.z) > 2.4) father = updateFather(father, [player.x, player.z], fdt, 8);
      else if (fatherMode === 'feast') father = [FEAST[0] - 2.5, FEAST[1] + 2];
      fs = Math.hypot(father[0] - before[0], father[1] - before[1]) / Math.max(fdt, 1e-3);
      fatherV.position.set(father[0], heightAt(father[0], father[1]), father[1]);
      const face = fs > 0.3 ? Math.atan2(father[0] - before[0], father[1] - before[1]) : fatherMode === 'wait' ? Math.PI : Math.atan2(player.x - father[0], player.z - father[1]);
      const dTurn = Math.atan2(Math.sin(face - fatherV.rotation.y), Math.cos(face - fatherV.rotation.y));
      fatherV.rotation.y += dTurn * Math.min(1, dt * 8);
      fatherV.animate(t, { speed: fs, grounded: true, emote: story?.key === 'home' && story.step === 2 && fs < 0.3 ? 1 : 0, riding: false, landed: 9 });
    }

    sun.position.set(player.x + 60, player.y + 110, player.z + 40);
    sun.target.position.set(player.x, player.y, player.z);
    const out = delivered >= ROAD_OPEN && !reduceMotion;
    depotV.update(t, bikesHome(delivered, out), out);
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

    if (!racing) tickGuide();

    // Region banner when crossing into a new area.
    const reg = regionAt(player.x, player.z);
    if (reg !== region && reg !== '바다') {
      region = reg;
      $('region').textContent = tr(reg);
      if (playTime - regionShownAt > 6 && (reg === '한옥 마을' || reg === '돌다리' || reg === '전망 언덕' || reg === '프로젝트 캠퍼스' || reg === '바닷길')) {
        regionShownAt = playTime;
        if (!mission && !story && !tale && !racing) banner('region', 'AREA', tr(reg), reg === '한옥 마을' ? tr('기와지붕 사이로 청사초롱이 걸린 마을') : '');
        else if (reg === '바닷길') banner('region', 'AREA', tr('🌊 바닷길'), tr('양옆으로 바닷물이 벽처럼 섰어요'));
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
      btn.textContent = a?.start ? tr('시작') : a ? a.label.replace(/^\S+\s/, '').slice(0, 16) || a.label : '';
      btn.classList.toggle('long', LANG === 'ko' && btn.textContent!.length > 6);
    }

    if (posing !== null && storyTime > posing) takePhoto();
    else renderer.render(scene, camera);

    // Labels above landmarks and nearby villagers.
    LANDMARKS.forEach((l, i) => {
      const p = atCrane() ? null : project(l.x, heightAt(l.x, l.z) + (l.key === 'map' ? 23 : 13), l.z, 460);
      const el = labels[i];
      el.style.display = p ? '' : 'none';
      if (p) el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -100%)`;
    });
    const dp = atCrane() ? null : project(DEPOT.x, heightAt(DEPOT.x, DEPOT.z) + 8, DEPOT.z, 200);
    depotLabel.style.display = dp ? '' : 'none';
    if (dp) depotLabel.style.transform = `translate(${dp[0]}px, ${dp[1]}px) translate(-50%, -100%)`;
    const bp = project(BOARD_SPOT[0], heightAt(...BOARD_SPOT) + 5, BOARD_SPOT[1], 60);
    boardLabel.style.display = bp ? '' : 'none';
    if (bp) boardLabel.style.transform = `translate(${bp[0]}px, ${bp[1]}px) translate(-50%, -100%)`;
    NPCS.forEach((n, i) => {
      const close = Math.hypot(player.x - n.x, player.z - n.z) < 16 && !(tale && i === ROBOT);
      const p = close ? project(n.x, heightAt(n.x, n.z) + 3, n.z, 60) : null;
      const el = npcLabels[i];
      el.style.display = p && talking?.npc !== n ? '' : 'none';
      if (p) el.style.transform = `translate(${p[0]}px, ${p[1]}px) translate(-50%, -100%)`;
    });

    renderSpeech();
    renderGlare();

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
    warp: warpTo,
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
    next: () => next?.key ?? null,
    story: () => (story ? { key: story.key, step: story.step } : null),
    storyDone: () => [...storyDone],
    roadLit: () => roadV.lit(),
    storyTarget: () => {
      if (!story) return null;
      const s = currentStep(story);
      const at = spring.pin(story, [player.x, player.z]);
      if (at) return at;
      if (s.targets.includes('father')) return spring.moving(story) ?? father;
      return storyTarget(story, player.x, player.z);
    },
    father: () => father,
    meter: () => story && spring.meter(story),
    lookAt: (x, z) => {
      yaw = yawToward([player.x, player.z], [x, z]);
    },
    sunk: () => sunk,
    crane: () => ({ off: craneOff(), good: playTime >= craneReady && craneGood() }),
    sacks: () => sacks,
    starlight: () => (search?.shown ?? 0) > 0,
    listening: () => listening && { phase: listening.phase, still: listening.still },
    harp: () => harp.next(),
    rope: () => ropes.next(),
    journey: () => (tale === 'atlas' ? journey.step : null),
    outage: () => (tale === 'outage' ? outage.step : null),
    delivered: () => delivered,
    power: () => Object.fromEntries(LANDMARKS.map((l) => [l.key, windows.power(l.key)])) as Record<LandmarkKey, number>,
    trial: () => room.current,
    trialsDone: () => [...trialsDone].filter(isTrial),
    race: () => racing && { phase: racing.phase, steps: racing.run.steps, heading: racing.run.scooter.heading, ranked: !!racing.ticket },
  };
  document.querySelectorAll<HTMLButtonElement>('.pick-item').forEach((b) => {
    b.addEventListener('click', () => setCharacter(b.dataset.char as CharKind));
  });
  setCharacter(charKind);
  renderQuest();
  // Every painted picture (signs, badges, ground) goes to the graphics card now. Handed over when first
  // seen, it waits for whatever the page is still drawing, which can stop the view for a moment.
  const sendPictures = () =>
    scene.traverse((o) => {
      const used = (o as THREE.Mesh).material as THREE.Material | THREE.Material[] | undefined;
      for (const m of used ? [used].flat() : [])
        for (const v of Object.values(m)) if (v instanceof THREE.CanvasTexture) renderer.initTexture(v);
    });
  sendPictures();
  // The signs are painted again when the web font has come.
  document.fonts?.ready.then(sendPictures).catch(() => undefined);
  requestAnimationFrame(frame);
  const enter = $<HTMLButtonElement>('enter');
  enter.disabled = false;
  enter.textContent = storyDone.length && next ? T`이어서: ${stopLabel(next)}` : tr('들어가기');
  enter.focus();
  enter.addEventListener('click', () => {
    $('intro').hidden = true;
    for (const id of ['quest', 'minimap-wrap']) $(id).hidden = false;
    if (coarse) $('touch').hidden = false;
    else $('help').hidden = false;
    canvas.focus();
    window.__world!.ready = true;
    track('world_language_used', LANG);
    window.portalBeacon?.trackAction();
    if (startLm) return;
    pointToNext();
    if (next) banner('story', next.kind === 'story' ? `${partName(next.key)} · ${chapterLabel(chapterDef(next.key))}` : tr('이어지는 프로젝트'), stopLabel(next), next.kind === 'story' ? tr('보라색 표시에서 E로 시작해요. 노란 선이 길을 알려줘요.') : next.link, 4000);
  });
  if (startLm) enter.click();
  // A dare from a friend, or a link to the race: the boards open at once.
  if (new URLSearchParams(location.search).get('race') === 'delivery') {
    dare = dareOf(location.search);
    enter.click();
    $('banner').hidden = true;
    openRace();
  }
  // A link from the portfolio's front page straight to the depot.
  if (new URLSearchParams(location.search).get('play') === 'delivery') {
    enter.click();
    visitDepot();
  }
}
