/**
 * Runs the three spring stories: keeps what is going on in each (the light on the road, the net,
 * the ears in the basket), says what the walker sees and hears, and tells main.ts where to look.
 */
import * as THREE from 'three';
import { heightAt, ZONES } from './island';
import { T, tr } from './lang';
import {
  APART, FULL_BASKET, HEAVES, PLENTY_FROM, TALKS, TIGHT, TIRED, TOO_NEAR, arrived, gleanStep, heave, lengthOf, newGlean, newNet, newWalk, nextEar, pace, pointAt, restNet, tooTight, walkStep,
  type Glean, type Net, type Walk,
} from './spring-play';
import { emmausView, gleanBasket, ruthView, shoreView } from './spring-view';
import { EMMAUS_BOARD, EMMAUS_ROAD, EMMAUS_TABLE, FIELD, SIDES, type ChapterKey, type StoryEvent, type StoryRun } from './story';
import type { StorySound } from './story-sound';
import type { RopePanel } from './rope-panel';
import { lambert, mesh } from './story-view';

type Point = [number, number];
export interface SpringHooks {
  /** What the walker holds. */
  carry: THREE.Object3D;
  sound: StorySound;
  calm: boolean;
  banner(kicker: string, title: string, sub: string, ms: number): void;
  toast(text: string, ms: number): void;
  hideToast(): void;
  /** Lets the sky move on to this time of day (0 midnight, 0.5 noon). */
  sky(phase: number): void;
  /** E does nothing for so many seconds, while something is seen to happen. */
  busy(seconds: number): void;
  wave(): void;
  look(at: Point): void;
  /** Puts the walker somewhere, looking toward a place. */
  place(at: Point, toward: Point): void;
  /** Where the view looks (see yawToward). */
  yaw(): number;
  rain(on: boolean): void;
  /** The four ropes on the screen. */
  ropes: RopePanel;
}
/** Words over somebody's head. */
export interface Said {
  at: [number, number, number];
  text: string;
}
/** Where the walker stands between too little and too much. */
export interface Meter {
  at: number;
  from: number;
  to: number;
  ok: boolean;
  ends: [string, string];
}
export interface Spring {
  group: THREE.Group;
  owns(key: ChapterKey | undefined): boolean;
  settle(key: ChapterKey, done: boolean): void;
  begin(key: ChapterKey): void;
  /** Takes everything out of the walker's hands. */
  drop(): void;
  apply(ev: StoryEvent): void;
  ok(run: StoryRun): boolean | undefined;
  /** Whoever is on the move in this step: the light or the reapers. */
  moving(run: StoryRun): Point | null;
  /** Where the pin points; undefined leaves it to the step. */
  pin(run: StoryRun, me: Point): Point | null | undefined;
  hint(run: StoryRun): string | null;
  meter(run: StoryRun): Meter | null;
  /** Walking beside the light nobody strides off by accident: the fastest walk, or null. `fast`: the run key is held. */
  stride(run: StoryRun, fast: boolean): number | null;
  view(run: StoryRun, me: Point, back: number): { eye: [number, number, number]; at: [number, number, number] } | null;
  /** What is said in the story being told, or just finished. */
  says(key: ChapterKey): Said[];
  /** Where the walker is held in this step instead of walking: on a roof, at a helm. */
  perch?(run: StoryRun): { x: number; y: number; z: number; heading: number } | null;
  /** What the walking keys or the stick say to the right (-1 … 1), also while held. */
  steer?(right: number): void;
  /** How far everything is lost in white light, and how dark a storm has made it (0 … 1). */
  glare?(): number;
  gloom?(): number;
  tick(run: StoryRun | null, me: Point, dt: number): void;
  update(t: number, dt: number, me: Point): void;
}

const KEYS: ChapterKey[] = ['emmaus', 'shore', 'ruth'];

function fishString(): THREE.Group {
  const g = new THREE.Group();
  const skin = lambert('#94a3b8', { emissive: '#334155', emissiveIntensity: 0.3 });
  for (let i = 0; i < 3; i++) {
    const f = mesh(new THREE.SphereGeometry(0.15, 10, 7), skin);
    f.scale.set(0.6, 1.8, 0.8);
    f.position.set((i - 1) * 0.26, i === 1 ? -0.05 : 0.02, 0);
    g.add(f);
  }
  const stick = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.95, 6).rotateZ(Math.PI / 2), lambert('#6b4a32'));
  stick.position.y = 0.28;
  g.add(stick);
  g.position.set(0, 0.95, 0.6);
  return g;
}

export function springStories(h: SpringHooks): Spring {
  const group = new THREE.Group();
  const roadV = emmausView(h.calm);
  const shoreV = shoreView(h.calm);
  const fieldV = ruthView();
  group.add(roadV, shoreV, fieldV);
  const basket = gleanBasket();
  const fish = fishString();

  let walk: Walk = newWalk();
  let net: Net = newNet();
  let hauled = 0;
  let glean: Glean = newGlean();
  /** Seconds since the bread was broken; large when it was not. */
  let known = 99;
  let running: StoryRun | null = null;
  /** Says something a little later, if the story is still where it was. */
  const later = (key: ChapterKey, step: number, ms: number, run: () => void) =>
    window.setTimeout(() => running?.key === key && running.step === step && run(), ms);

  const talks = [
    tr('🏮 "무슨 일로 그렇게 슬퍼하나요?"'),
    tr('🚶 "우리가 따르던 분이 떠나셨어요. 다 끝난 줄 알았어요"'),
    tr('🏮 등불이 오래된 약속 이야기를 처음부터 들려줘요'),
    tr('💛 이상해요. 듣고 있으니 마음이 따뜻해져요'),
  ];
  const isStep = (run: StoryRun | null, key: ChapterKey, step: number): boolean => run?.key === key && run.step === step;
  const spring: Spring = {
    group,
    owns: (key) => !!key && KEYS.includes(key),
    settle(key, done) {
      if (key === 'emmaus') {
        roadV.setActive(false);
        roadV.setStage(done ? 'end' : 'wait');
        walk = newWalk();
        known = 99;
      }
      if (key === 'shore') {
        shoreV.setActive(false);
        shoreV.setStage(done ? 'end' : 'dock');
        net = newNet();
        hauled = 0;
      }
      if (key === 'ruth') {
        fieldV.setActive(false);
        fieldV.reset(done);
        glean = newGlean();
      }
    },
    begin(key) {
      if (key === 'emmaus') roadV.setActive(true);
      if (key === 'shore') shoreV.setActive(true);
      if (key === 'ruth') {
        fieldV.setActive(true);
        basket.fill(0);
        h.carry.add(basket);
      }
    },
    drop: () => h.carry.remove(basket, fish),

    apply(ev) {
      if (ev.kind === 'other') {
        // Once more on the side that was empty all night.
        shoreV.cast(0);
        h.busy(2.4);
        later('shore', 2, 1700, () => h.toast(tr('🕸️ 왼쪽은 이번에도 비었어요. 물가의 빛은 오른쪽에 던져 보라고 했어요'), 3000));
        return;
      }
      if (ev.kind === 'miss') {
        net = heave(net).next;
        h.sound.string(160);
        h.toast(tr('🕸️ 그물이 너무 팽팽해요! 잠깐 손을 늦춰요'), 1600);
        return;
      }
      switch (ev.effect) {
        case 'set-out':
          walk = newWalk();
          roadV.setStage('walk');
          h.look([0, 400]);
          h.banner(tr('엠마오 가는 길'), tr('🏮 낯선 등불이 곁으로 왔어요'), tr('너무 빠르지도 느리지도 않게, 등불과 나란히 걸어 보세요.'), 3600);
          break;
        case 'evening':
          roadV.setStage('door');
          h.hideToast();
          h.banner(tr('엠마오 가는 길'), tr('🌇 날이 저물었어요'), tr('등불은 더 멀리 가려는 듯해요. "저희 집에 묵어 가세요" 하고 붙잡아요.'), 3600);
          break;
        case 'come-in':
          roadV.setStage('table');
          h.toast(tr('🏠 함께 밥상에 앉았어요. 등불이 빵을 들어 건네요'), 2600);
          break;
        case 'known':
          roadV.setStage('known');
          known = 0;
          h.hideToast();
          h.look([0, 400]);
          h.sky(0.84);
          for (const [i, f] of [392, 523.25, 659.25].entries()) window.setTimeout(() => h.sound.string(f), i * 180);
          h.banner(tr('엠마오 가는 길'), tr('✨ 아, 그분이었어요!'), tr('알아본 순간 빛은 보이지 않았어요. 밤이 깊었지만 이 소식을 전하러 가요. 달려도 좋아요!'), 4600);
          break;
        case 'told':
          roadV.setStage('met');
          h.wave();
          break;

        case 'cast-off':
          shoreV.setStage('night');
          h.banner(tr('물가의 아침'), tr('🌌 깜깜한 바다 위예요'), tr('배 왼쪽에서 그물을 던져 보세요.'), 3000);
          break;
        case 'empty':
          shoreV.cast(0);
          h.busy(2.6);
          later('shore', 1, 1700, () => h.toast(tr('🕸️ 빈 그물이에요. 밤새 한 마리도 못 잡았대요'), 2400));
          break;
        case 'stranger':
          shoreV.cast(0);
          h.sky(0.21);
          window.setTimeout(() => {
            if (!isStep(running, 'shore', 2)) return;
            shoreV.setStage('called');
            h.banner(tr('물가의 아침'), tr('✨ 물가에 빛이 서 있어요'), tr('"배 오른쪽에 그물을 던져 보렴."'), 4200);
          }, 2300);
          break;
        case 'catch':
          net = newNet();
          hauled = 0;
          shoreV.setStage('full');
          h.sky(0.235);
          h.hideToast();
          h.banner(tr('물가의 아침'), tr('🐟 그물이 가득 찼어요!'), tr('빨갛게 팽팽해지면 잠깐 쉬고, 느슨해지면 다시 당겨요.'), 3000);
          break;
        case 'heave':
          net = heave(net).next;
          hauled = ev.kind === 'step' ? ev.done : HEAVES;
          h.sound.thud();
          break;
        case 'landed':
          hauled = HEAVES;
          shoreV.setStage('ashore');
          h.sky(0.262);
          h.sound.thud();
          h.banner(tr('물가의 아침'), tr('🌅 뭍에 닿았어요'), tr('백쉰세 마리나 되는데 그물은 하나도 찢어지지 않았어요.'), 3400);
          break;
        case 'fish':
          shoreV.setStage('served');
          h.carry.add(fish);
          h.toast(tr('🔥 벌써 숯불이 피워져 있어요. 빵과 생선도 있어요'), 3000);
          break;
        case 'breakfast':
          h.carry.remove(fish);
          shoreV.setStage('end');
          h.sky(0.29);
          h.wave();
          break;

        case 'ask':
          glean = newGlean();
          fieldV.setStage('glean');
          h.look([90, 710]);
          h.banner(tr('룻의 이삭'), tr('🌾 "일꾼들 뒤에서 주우세요"'), tr('일꾼들과 적당히 떨어져서, 떨어진 이삭 위를 지나가면 주워요.'), 3800);
          break;
        case 'gleaned':
          fieldV.setStage('thresh');
          h.hideToast();
          h.banner(tr('룻의 이삭'), tr('🧺 바구니가 가득 찼어요'), tr('밭 위쪽 멍석에서 이삭을 떨어 봐요.'), 3000);
          break;
        case 'beat':
        case 'measure': {
          const n = ev.kind === 'step' ? ev.done : 3;
          fieldV.beat(ev.effect === 'measure' ? 3 : n);
          basket.fill(1 - (ev.effect === 'measure' ? 3 : n) * 0.2);
          h.sound.thud();
          h.busy(0.5);
          if (ev.effect === 'measure') {
            fieldV.setStage('home');
            h.toast(tr('🌾 알곡이 수북해요! 하루 주운 것치고는 너무 많은데요?'), 3200);
          }
          break;
        }
        case 'home':
          fieldV.setStage('end');
          h.wave();
          break;
      }
    },

    ok(run) {
      if (isStep(run, 'emmaus', 1)) return arrived(walk, EMMAUS_ROAD);
      if (isStep(run, 'shore', 3)) return !tooTight(net);
      if (isStep(run, 'ruth', 1)) return glean.basket >= FULL_BASKET;
      return undefined;
    },
    moving(run) {
      if (isStep(run, 'emmaus', 1)) return pointAt(EMMAUS_ROAD, walk.s).at;
      if (isStep(run, 'ruth', 1)) return pointAt(FIELD, glean.s % lengthOf(FIELD)).at;
      return null;
    },
    pin(run, me) {
      if (isStep(run, 'emmaus', 1)) return walk.near ? null : spring.moving(run);
      if (isStep(run, 'ruth', 1)) return nextEar(glean, FIELD, me);
      // On deck the pin would stand in the net.
      if (run.key === 'shore' && run.step === 1) return Math.hypot(me[0] - SIDES[0][0], me[1] - SIDES[0][1]) < 2.4 ? null : undefined;
      if (isStep(run, 'shore', 3)) return null;
      return undefined;
    },
    hint(run) {
      if (isStep(run, 'emmaus', 1)) {
        const told = T`이야기 ${walk.told}/${TALKS}`;
        if (!walk.near) return walk.gap > 0 ? tr('등불보다 앞섰어요. 잠깐 기다려요') : tr('뒤처졌어요. 조금 서둘러요');
        if (pace(walk.s, walk.rested) < 1) return tr('🌇 다리 위에 잠깐 멈춰 바다를 봐요');
        return `${tr('🏮 나란히 걷고 있어요')} · ${told}`;
      }
      if (isStep(run, 'shore', 3)) return tooTight(net) ? T`✋ 팽팽해요. 잠깐 쉬어요 (${hauled}/${HEAVES})` : T`💪 지금 당겨요 (${hauled}/${HEAVES})`;
      if (isStep(run, 'ruth', 1)) {
        const got = T`이삭 ${Math.min(FULL_BASKET, glean.basket)}/${FULL_BASKET}`;
        if (glean.gap < TOO_NEAR) return `${tr('너무 가까워요. 잠깐 서요')} · ${got}`;
        if (glean.gap > TIRED) return `${tr('일꾼들이 기다려요. 다가가요')} · ${got}`;
        return `${glean.s > PLENTY_FROM ? tr('🌾 한 움큼씩 떨어진 이삭을 주워요') : tr('🌾 떨어진 이삭을 주워요')} · ${got}`;
      }
      return null;
    },
    meter(run) {
      if (isStep(run, 'emmaus', 1)) {
        const side = APART / 24;
        const at = 0.5 + (walk.near ? Math.max(-side, Math.min(side, walk.gap / 24)) : Math.sign(walk.gap) * Math.max(side + 0.04, Math.min(0.5, Math.abs(walk.gap) / 24)));
        return { at, from: 0.5 - side, to: 0.5 + side, ok: walk.near, ends: [tr('뒤'), tr('앞')] };
      }
      if (isStep(run, 'shore', 3)) return { at: net.tight, from: 0, to: TIGHT, ok: !tooTight(net), ends: [tr('느슨'), tr('팽팽')] };
      if (isStep(run, 'ruth', 1)) {
        const wide = TIRED + 4;
        return { at: Math.min(1, glean.gap / wide), from: TOO_NEAR / wide, to: TIRED / wide, ok: glean.gap >= TOO_NEAR && glean.gap <= TIRED, ends: [tr('가까움'), tr('멂')] };
      }
      return null;
    },
    says: () => [],
    stride: (run, fast) => (!fast && isStep(run, 'emmaus', 1) && walk.near ? Math.max(2, pace(walk.s, walk.rested) + 1.2) : null),
    view(run, me, back) {
      const tableSoon = isStep(run, 'emmaus', 3);
      const flash = isStep(run, 'emmaus', 4) && known < 3.2;
      if ((tableSoon || flash) && Math.hypot(me[0] - EMMAUS_TABLE[0], me[1] - EMMAUS_TABLE[1]) < 4) {
        const y = heightAt(...EMMAUS_TABLE);
        return { eye: [EMMAUS_TABLE[0] + 6 * back, y + 3.8 * back, EMMAUS_TABLE[1] + 4.6 * back], at: [EMMAUS_BOARD[0], y + 1.2, EMMAUS_BOARD[1] - 0.6] };
      }
      if (isStep(run, 'shore', 3)) {
        const [x, z] = SIDES[1];
        const { y } = ZONES.lake;
        return { eye: [x + 9 * back, y + 5 * back, z - 11 * back], at: [x + 0.4, y - 0.4, z - 3.4] };
      }
      return null;
    },

    tick(run, me, dt) {
      running = run;
      known += dt;
      if (isStep(run, 'emmaus', 1)) {
        const was = walk;
        walk = walkStep(was, EMMAUS_ROAD, me, dt);
        if (walk.told > was.told) h.toast(talks[walk.told - 1], 4300);
      }
      if (isStep(run, 'shore', 3)) {
        net = restNet(net, dt);
        shoreV.haul(hauled, net.tight);
      }
      if (isStep(run, 'ruth', 1)) {
        const was = glean;
        const { next, got } = gleanStep(was, FIELD, me, dt);
        glean = next;
        if (got) {
          basket.fill(Math.min(1, glean.basket / FULL_BASKET));
          h.sound.string(got > 1 ? 659.25 : 523.25);
        }
        if (was.s <= PLENTY_FROM && glean.s > PLENTY_FROM) h.toast(tr('🌾 어? 이제 이삭이 한 움큼씩 떨어져 있어요. 누가 흘린 걸까요?'), 3600);
      }
    },
    update(t, dt, me) {
      roadV.update(t, dt, { me, walk });
      shoreV.update(t, dt);
      fieldV.update(t, dt, { me, glean });
    },
  };
  return spring;
}

/** Several of them as one: each story is answered by whoever owns it. */
export function together(all: Spring[]): Spring {
  const group = new THREE.Group();
  group.add(...all.map((s) => s.group));
  const of = (key: ChapterKey) => all.find((s) => s.owns(key));
  return {
    group,
    owns: (key) => all.some((s) => s.owns(key)),
    settle: (key, done) => of(key)?.settle(key, done),
    begin: (key) => of(key)?.begin(key),
    drop: () => all.forEach((s) => s.drop()),
    apply: (ev) => of(ev.key)?.apply(ev),
    ok: (run) => of(run.key)?.ok(run),
    moving: (run) => of(run.key)?.moving(run) ?? null,
    pin: (run, me) => of(run.key)?.pin(run, me),
    hint: (run) => of(run.key)?.hint(run) ?? null,
    meter: (run) => of(run.key)?.meter(run) ?? null,
    stride: (run, fast) => of(run.key)?.stride(run, fast) ?? null,
    view: (run, me, back) => of(run.key)?.view(run, me, back) ?? null,
    says: (key) => of(key)?.says(key) ?? [],
    perch: (run) => of(run.key)?.perch?.(run) ?? null,
    steer: (right) => all.forEach((s) => s.steer?.(right)),
    glare: () => Math.max(...all.map((s) => s.glare?.() ?? 0)),
    gloom: () => Math.max(...all.map((s) => s.gloom?.() ?? 0)),
    tick: (run, me, dt) => all.forEach((s) => s.tick(run, me, dt)),
    update: (t, dt, me) => all.forEach((s) => s.update(t, dt, me)),
  };
}
