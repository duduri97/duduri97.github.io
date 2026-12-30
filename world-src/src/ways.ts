/**
 * Runs the three stories in story-ways.ts the way spring.ts runs its own: the mat over the hole, the
 * voice in the glare, the bow in the waves; and what is said, heard and shown.
 */
import * as THREE from 'three';
import { ZONES } from './island';
import { T, tr } from './lang';
import { ROPE_COLORS, ROPE_KEYS } from './rope-panel';
import type { Said, Spring, SpringHooks } from './spring';
import type { ChapterKey, StoryRun } from './story';
import { BONFIRE, CALLS, FULL_HOUSE, HELM, ROOF_CORNERS, ROOF_HOLE, SWIMMERS, WARY, WAY_KEYS } from './story-ways';
import { HOLD, ROPE, SAFE, helmStep, ledStep, newHelm, rodeOut, sideOf, steady, type Helm } from './ways-play';
import { brightView, roofView, voyageView } from './ways-view';

type Point = [number, number];
/** The walker never moves more than this many seconds a frame; the storm keeps the same clock. */
const STEP = 0.05;
/** Slower than an ordinary walk, with a friend on the shoulder or nothing to see. */
const CARRYING = 6;
const GROPING = 6.5;
/** The four stay at the hole for a moment and watch him stand up. */
const WATCH = 3.4;
const CALL_EVERY = 2.6;
/** The waves begin when the title has gone. */
const TITLE = 3;
const QUIET = 4;
const EAST = Math.PI / 2;
/** Down from the roof, to the side of the front door. */
const YARD_SPOT: Point = [-85.4, 694.6];

export function waysStories(h: SpringHooks): Spring {
  const group = new THREE.Group();
  const roofV = roofView(h.calm, ROOF_CORNERS.map((_, i) => ROPE_COLORS[ROPE_KEYS.findIndex((k) => k === i)]));
  const roadV = brightView(h.calm);
  const shipV = voyageView(h.calm);
  group.add(roofV, roadV, shipV);

  let clock = 0;
  /** When this step began: nobody talks over the title. */
  let stepAt = 0;
  let stepNo = -1;
  let running: StoryRun | null = null;
  let me: Point = [0, 0];
  /** 지붕을 연 친구들 */
  let down = false;
  let downAt = -99;
  /** 눈부신 길: how many calls have been followed, when the last one was heard, and how white it is. */
  let call = 0;
  let calledAt = -99;
  let white = 0;
  let restAt = -99;
  let met: { i: number; at: number } | null = null;
  /** 바울의 배 */
  let helm: Helm = newHelm();
  let rudder = 0;
  let galeAt = -99;
  let raining = false;
  let pulled: { i: number; at: number } | null = null;

  const isStep = (run: StoryRun | null, key: ChapterKey, step: number): boolean => run?.key === key && run.step === step;
  const chord = (notes: number[], gap = 150) => notes.forEach((f, i) => window.setTimeout(() => h.sound.string(f), i * gap));
  const rain = (on: boolean) => {
    if (raining !== on) h.rain((raining = on));
  };
  const onRoof = (run: StoryRun | null) => run?.key === 'roof' && (run.step === 3 || run.step === 4 || (run.step === 5 && clock - downAt < WATCH));
  const atHelm = (run: StoryRun | null) => isStep(run, 'voyage', 2);
  const groping = (run: StoryRun | null) => run?.key === 'damascus' && run.step >= 1 && run.step <= 3;

  const ways: Spring = {
    group,
    owns: (key) => !!key && WAY_KEYS.includes(key),
    settle(key, done) {
      if (key === 'roof') {
        // Whoever stops up there is brought down first: the ground under the roof is all house.
        if (onRoof(running)) h.place(YARD_SPOT, [FULL_HOUSE.x + FULL_HOUSE.hx, FULL_HOUSE.z]);
        roofV.setActive(false);
        roofV.setStage(done ? 'mended' : 'wait');
        down = false;
        downAt = -99;
      }
      if (key === 'damascus') {
        roadV.setActive(false);
        roadV.setStage('walk');
        call = white = 0;
        met = null;
      }
      if (key === 'voyage') {
        rain(false);
        shipV.setActive(false);
        shipV.setStage(done ? 'left' : 'pier');
        shipV.lean(0);
        pulled = null;
      }
    },
    begin(key) {
      if (key === 'roof') roofV.setActive(true);
      if (key === 'damascus') roadV.setActive(true);
      if (key === 'voyage') shipV.setActive(true);
    },
    drop: () => h.ropes.close(),

    apply(ev) {
      if (ev.kind === 'miss' || ev.kind === 'other') return;
      const n = ev.kind === 'step' ? ev.done : 0;
      switch (ev.effect) {
        case 'lift-mat':
          roofV.setStage('carry');
          h.wave();
          h.toast(tr('🤝 넷이서 하나, 둘, 셋! 조심조심 걸어요'), 2600);
          break;
        case 'packed':
          h.banner(tr('지붕을 연 친구들'), tr('🚪 문 앞까지 사람이 가득해요'), tr('비집고 들어갈 틈이 없어요. 친구가 집 옆 계단을 가리켜요.'), 3800);
          break;
        case 'up-roof':
          roofV.setStage('climb');
          h.hideToast();
          h.busy(1);
          h.toast(tr('🪜 지붕 위로 올라왔어요. 바로 아래가 그 방이에요'), 2600);
          break;
        case 'tile':
        case 'hole':
          roofV.open(ev.effect === 'hole' ? 3 : n);
          h.sound.thud();
          if (ev.effect === 'tile') {
            h.toast(n === 1 ? tr('🧱 흙과 갈대를 걷었어요. 빛이 새어 나와요') : tr('👀 안에 있던 사람들이 올려다봐요'), 2000);
            break;
          }
          roofV.setStage('ropes');
          h.hideToast();
          h.ropes.open((result, ropes) => {
            if (result === 'tilt') {
              roofV.swing();
              h.sound.thud();
              return;
            }
            roofV.ropes(ropes.out);
            h.sound.string(392 - 40 * (ropes.out.reduce((a, b) => a + b, 0) / ROPE));
            if (result === 'down') down = true;
          });
          break;
        case 'let-down':
          downAt = clock;
          h.ropes.close();
          roofV.setStage('down');
          chord([392, 523.25, 659.25]);
          h.banner(tr('지붕을 연 친구들'), tr('☀️ 친구가 일어섰어요!'), tr('"자리를 들고 집으로 가렴." 따뜻한 목소리가 들려요. 문 앞으로 가요.'), 4200);
          break;
        case 'walks-out':
          roofV.setStage('end');
          chord([523.25, 659.25, 783.99, 1046.5]);
          h.wave();
          break;

        case 'blinded':
          call = 0;
          calledAt = clock + 1.5;
          roadV.setStage('led');
          chord([783.99, 1046.5, 1318.5], 90);
          h.banner(tr('눈부신 길'), tr('☀️ 하늘에서 눈부신 빛이 쏟아져요'), tr('"사울아, 왜 나를 힘들게 하니?" 앞이 보이지 않아요. 친구 목소리를 따라가요.'), 4600);
          break;
        case 'led':
          roadV.setStage('rest');
          restAt = clock + 99;
          h.hideToast();
          h.toast(tr('🏠 집에 닿았어요. 친구가 손을 자리에 얹어 줘요'), 2800);
          break;
        case 'three-nights':
          restAt = clock;
          roadV.setStage('rest');
          h.sound.string(261.63);
          h.toast(tr('🌙 하루, 이틀, 사흘… 아무것도 보지 못하고 조용히 기다려요'), 3600);
          break;
        case 'sees':
          roadV.setStage('sees');
          chord([523.25, 659.25, 783.99]);
          h.banner(tr('눈부신 길'), tr('👀 다시 보여요!'), tr('눈에서 비늘 같은 것이 떨어졌어요. 처음 보인 건 나를 "형제"라고 부른 이웃이에요.'), 4200);
          break;
        case 'meet-again':
        case 'new-name': {
          const i = WARY.findIndex((p) => p === ev.at);
          if (i >= 0) {
            roadV.greet(i);
            met = { i, at: clock };
          }
          chord([523.25, 659.25], 110);
          h.wave();
          if (ev.effect === 'new-name') {
            roadV.setStage('end');
            chord([523.25, 659.25, 783.99, 1046.5], 170);
          } else h.toast(n === 1 ? tr('👋 한 사람이 조심스레 손을 흔들어요') : tr('👋 이제 한 사람 남았어요'), 2000);
          break;
        }

        case 'aboard':
          shipV.setStage('aboard');
          h.sound.noise('wind', 3);
          h.banner(tr('바울의 배'), tr('🌬️ 바람이 점점 세져요'), tr('배 뒤쪽으로 가서 키를 잡아요.'), 3200);
          break;
        case 'gale':
          helm = newHelm();
          galeAt = clock;
          rain(true);
          shipV.setStage('gale');
          h.sound.noise('wind', 5);
          h.banner(tr('바울의 배'), tr('☸️ 큰 폭풍이에요!'), tr('왼쪽·오른쪽으로 키를 돌려 뱃머리를 파도 쪽에 둬요.'), 3600);
          break;
        case 'rode-out':
          rain(false);
          shipV.lean(0);
          shipV.setStage('calm');
          // The whole night goes by; it is first light when they see land.
          h.sky(0.235);
          chord([392, 493.88, 587.33]);
          h.banner(tr('바울의 배'), tr('🌊 밤새 버텨 냈어요'), tr('바울이 빵을 들고 말해요. "힘내요. 한 사람도 다치지 않을 거예요."'), 4200);
          break;
        case 'courage':
          shipV.setStage('swim');
          h.sound.thud();
          h.busy(2.4);
          h.banner(tr('바울의 배'), tr('🏝️ 쿵! 배가 모래톱에 걸렸어요'), tr('모두 널빤지를 붙잡고 헤엄쳐 와요. 물가에서 손을 잡아 줘요.'), 4200);
          break;
        case 'ashore-one':
        case 'all-ashore': {
          const i = SWIMMERS.findIndex((p) => p === ev.at);
          if (i >= 0) {
            shipV.save(i);
            pulled = { i, at: clock };
          }
          chord([440, 554.37], 100);
          h.wave();
          if (ev.effect === 'all-ashore') {
            shipV.setStage('fire');
            h.hideToast();
            h.banner(tr('바울의 배'), tr('🙌 한 사람도 빠짐없이 모였어요'), tr('다들 젖어서 추워해요. 장작을 모아 불을 피워요.'), 3400);
          } else h.toast(T`🤝 ${n}명이 올라왔어요`, 1800);
          break;
        }
        case 'log':
        case 'islanders':
          shipV.wood(ev.effect === 'islanders' ? 3 : n);
          h.sound.thud();
          if (ev.effect === 'log') {
            h.busy(1.4);
            h.toast(n === 1 ? tr('🔥 불씨가 붙었어요') : tr('👀 불빛을 보고 섬 사람들이 다가와요'), 2200);
            break;
          }
          shipV.setStage('end');
          h.look(BONFIRE);
          h.sky(0.3);
          chord([392, 523.25, 659.25, 783.99]);
          h.wave();
          break;
      }
    },

    ok(run) {
      if (isStep(run, 'roof', 4)) return down;
      if (isStep(run, 'damascus', 1)) return call >= CALLS.length;
      if (atHelm(run)) return rodeOut(helm);
      return undefined;
    },
    moving: (run) => (isStep(run, 'damascus', 1) ? CALLS[Math.min(call, CALLS.length - 1)] : null),
    // Up on the roof, in the glare and at the helm a pin would only stand in the way.
    pin: (run) => (onRoof(run) || (run.key === 'damascus' && (run.step === 1 || run.step === 2)) || atHelm(run) ? null : undefined),
    hint(run) {
      if (isStep(run, 'damascus', 1)) {
        const way = T`${call}/${CALLS.length}`;
        const from = {
          ahead: tr('👂 앞에서 목소리가 들려요'),
          left: tr('👂 왼쪽에서 목소리가 들려요'),
          right: tr('👂 오른쪽에서 목소리가 들려요'),
          behind: tr('👂 뒤에서 목소리가 들려요'),
        }[sideOf(h.yaw(), me, CALLS[Math.min(call, CALLS.length - 1)])];
        return `${from} · ${way}`;
      }
      if (atHelm(run)) {
        const done = T`버틴 만큼 ${Math.min(100, Math.floor((helm.held / HOLD) * 100))}%`;
        const say = steady(helm) ? tr('☸️ 좋아요, 이대로!') : helm.turn > 0 ? tr('⬅️ 왼쪽으로 돌려요!') : tr('➡️ 오른쪽으로 돌려요!');
        return `${say} · ${done}`;
      }
      return null;
    },
    meter: (run) =>
      atHelm(run) ? { at: (helm.turn + 1) / 2, from: (1 - SAFE) / 2, to: (1 + SAFE) / 2, ok: steady(helm), ends: [tr('왼쪽'), tr('오른쪽')] } : null,
    stride: (run) => (isStep(run, 'roof', 1) || isStep(run, 'roof', 2) ? CARRYING : isStep(run, 'damascus', 1) || isStep(run, 'damascus', 2) ? GROPING : null),
    view(run, _at, back) {
      if (onRoof(run)) {
        const [x, z] = ROOF_HOLE;
        const y = roofV.top;
        // Steep enough to see the floor through the hole; lower while the ropes are on the screen.
        const low = run.step === 4 ? 1 : 0;
        return { eye: [x + 1.2, y + (9.8 + low * 1.6) * back, z + 6.2 * back], at: [x, y - 1, z + low * 0.9] };
      }
      if (atHelm(run)) return { eye: [HELM[0] - 9.5 * back, ZONES.gale.y + 6.6 * back, HELM[1]], at: [HELM[0] + 5, ZONES.gale.y + 1.4, HELM[1]] };
      return null;
    },
    perch(run) {
      if (onRoof(run)) {
        const [x, z] = ROOF_CORNERS[0];
        return { x, y: roofV.top, z, heading: Math.atan2(ROOF_HOLE[0] - x, ROOF_HOLE[1] - z) };
      }
      if (atHelm(run)) {
        const at = shipV.helm();
        return { x: at.x, y: at.y, z: at.z, heading: EAST - helm.turn * 0.4 };
      }
      return null;
    },
    steer: (right) => (rudder = right),
    glare: () => white,
    gloom: () => (raining ? 1 : 0),
    says(key) {
      const out: Said[] = [];
      const say = (at: THREE.Vector3, text: string) => out.push({ at: [at.x, at.y, at.z], text });
      const run = running;
      const calm = clock - stepAt > QUIET;
      if (key === 'roof') {
        if (run?.step === 0 && calm) say(roofV.friend(), tr('나도 저 집에 가 보고 싶어'));
        if (run?.step === 1 || (run?.step === 2 && calm)) say(roofV.crowd(), tr('자리가 없어요!'));
        if (!run || (run.step === 5 && clock - downAt > 2.4)) say(roofV.friend(), tr('내가 걸어요! 고마워!'));
      }
      if (key === 'damascus') {
        if (run?.step === 1) say(roadV.caller(), [tr('이쪽이에요!'), tr('여기예요, 천천히!'), tr('손을 뻗어 봐요!')][call % 3]);
        if (run?.step === 3 && clock - restAt > 4) say(roadV.visitor(), tr('사울 형제, 나는 아나니아예요'));
        if (run?.step === 4) WARY.forEach((_, i) => !run.done.has(i) && say(roadV.mouth(i), [tr('어… 그 사람이다'), tr('정말 괜찮을까?'), tr('무서운데…')][i]));
        if (met && clock - met.at < 3.2) say(roadV.mouth(met.i), [tr('반가워요, 형제!'), tr('얼굴이 달라졌네요!'), tr('이제 바울이라 부를게요')][met.i]);
      }
      if (key === 'voyage') {
        if (run?.step === 2 && clock - galeAt > TITLE) say(shipV.paul(), steady(helm) ? tr('잘하고 있어요!') : tr('꽉 잡아요!'));
        if (run?.step === 3 && calm) say(shipV.paul(), tr('든든히 먹어 둬요'));
        if (pulled && clock - pulled.at < 2.6) say(shipV.swimmer(pulled.i), [tr('푸하, 살았다!'), tr('고마워요!'), tr('손이 따뜻해요'), tr('다들 무사해요?')][pulled.i]);
      }
      return out;
    },

    tick(run, at, dt) {
      if (run?.key !== running?.key || run?.step !== stepNo) {
        stepAt = clock;
        stepNo = run?.step ?? -1;
      }
      running = run;
      me = at;
      clock += dt;
      const step = Math.min(STEP, dt);
      if (isStep(run, 'roof', 5) && downAt > 0 && clock - downAt >= WATCH) {
        // Down the steps again, to the side of the door.
        downAt = -99;
        h.place(YARD_SPOT, [FULL_HOUSE.x + FULL_HOUSE.hx, FULL_HOUSE.z]);
      }
      if (isStep(run, 'damascus', 1)) {
        const was = call;
        call = ledStep(call, CALLS, at);
        if (call > was) {
          calledAt = clock;
          chord([659.25, 880], 100);
        } else if (clock - calledAt > CALL_EVERY) {
          calledAt = clock;
          const near = Math.hypot(CALLS[call][0] - at[0], CALLS[call][1] - at[1]);
          h.sound.string(Math.max(330, 660 - near * 18));
        }
      }
      const goal = groping(run) ? 1 : 0;
      white += Math.max(-dt / 2.4, Math.min(dt / 0.35, goal - white));
      if (atHelm(run) && clock - galeAt > TITLE) {
        const was = helm;
        helm = helmStep(was, rudder, step);
        if (helm.soaked > was.soaked) {
          shipV.splash();
          h.sound.noise('wind', 1.6);
          h.toast(tr('🌊 파도가 넘어왔어요! 뱃머리를 가운데로 돌려요'), 2000);
        }
      }
      shipV.lean(atHelm(run) ? helm.turn : 0);
    },
    update(t, dt, at) {
      roofV.update(t, dt, at);
      roadV.update(t, dt, { me: at, call });
      shipV.update(t, dt, at);
    },
  };
  return ways;
}
