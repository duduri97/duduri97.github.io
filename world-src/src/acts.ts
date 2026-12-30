/**
 * Runs the three stories after the lake the way spring.ts runs its own: whose greeting is on the
 * walker's lips, who has woken up, which gates are open; and what is said, heard and shown.
 */
import * as THREE from 'three';
import { heightAt } from './island';
import { T, tr } from './lang';
import { TIPTOE, gateNote, neighbourNear, newSneak, nextGate, sneakStep, snoring, stepBack, wordAt, wordsLeft, type Sneak } from './acts-play';
import { cityView, flame, pentecostView, yardView } from './acts-view';
import type { Said, Spring, SpringHooks } from './spring';
import { chapterDef, type ChapterKey, type StoryRun } from './story';
import { ACT_KEYS, CELL_SPOT, CITY_GATES, FAR_FRIENDS, GATE_COUNT, YARD } from './story-acts';

type Point = [number, number];
/** Slower than this is standing still, units a second. */
const STILL = 0.6;
/** The walker never moves more than this many seconds a frame; the snoring keeps the same clock, so slow phones get as many steps. */
const STEP = 0.05;
/** The snoring is written over the sleepers once the title has gone. */
const TITLE = 3.6;

export function actsStories(h: SpringHooks): Spring {
  const group = new THREE.Group();
  const ringV = pentecostView(h.calm);
  const yardV = yardView(h.calm);
  const cityV = cityView(h.calm);
  group.add(ringV, yardV, cityV);
  /** The walker's own little flame. */
  const own = flame();
  own.position.set(0, 2.75, 0);

  let clock = 0;
  let running: StoryRun | null = null;
  let me: Point = [0, 0];
  /** 오순절: seconds since the wind; whose greeting was last understood, and when. */
  let blown = 99;
  let greeted: { i: number; at: number } | null = null;
  /** 저절로 열린 문 */
  let sneak: Sneak = newSneak();
  let last: Point | null = null;
  let freeAt = -99;
  let raps = 0;
  let rapAt = -99;

  const isStep = (run: StoryRun | null, key: ChapterKey, step: number): boolean => run?.key === key && run.step === step;
  const reach = chapterDef('pentecost').steps[1].reach;
  const facing = (run: StoryRun, far = reach) => (isStep(run, 'pentecost', 1) ? neighbourNear(FAR_FRIENDS.map((f) => f.at), run.done, me, far) : null);
  const word = (run: StoryRun) => wordAt(clock, wordsLeft(FAR_FRIENDS.length, run.done));
  const later = (key: ChapterKey, step: number, ms: number, run: () => void) =>
    window.setTimeout(() => isStep(running, key, step) && run(), ms);
  const chord = (notes: number[], gap = 150) => notes.forEach((f, i) => window.setTimeout(() => h.sound.string(f), i * gap));

  const acts: Spring = {
    group,
    owns: (key) => !!key && ACT_KEYS.includes(key),
    settle(key, done) {
      if (key === 'pentecost') {
        ringV.setActive(false);
        ringV.setStage(done ? 'end' : 'wait');
        blown = 99;
        greeted = null;
      }
      if (key === 'freed') {
        yardV.setActive(false);
        yardV.setStage('open');
        sneak = newSneak();
        last = null;
        raps = 0;
      }
      if (key === 'newcity') {
        cityV.setActive(false);
        cityV.setStage(done ? 'end' : 'none');
      }
    },
    begin(key) {
      if (key === 'pentecost') ringV.setActive(true);
      if (key === 'freed') {
        yardV.setActive(true);
        yardV.setStage('shut');
        h.place([CELL_SPOT[0] + 0.8, CELL_SPOT[1]], [YARD.x0, YARD.z]);
      }
      if (key === 'newcity') {
        cityV.setActive(true);
        cityV.setStage('gates');
      }
    },
    drop: () => h.carry.remove(own),

    apply(ev) {
      if (ev.kind === 'miss') {
        h.toast(tr('🗣️ 아직 말이 달라요. 내 말풍선이 이웃과 같아질 때까지 기다려요'), 2200);
        return;
      }
      if (ev.kind === 'other') return;
      const i = 'at' in ev && ev.at ? FAR_FRIENDS.findIndex((f) => f.at === ev.at) : -1;
      switch (ev.effect) {
        case 'flames':
          blown = 0;
          ringV.setStage('wind');
          h.carry.add(own);
          own.burn(0, 0);
          h.sound.noise('wind', 4.2);
          h.banner(tr('오순절 아침'), tr('🌬️ 갑자기 큰 바람 소리가 나요'), tr('불꽃 같은 작은 빛이 한 사람 한 사람 위에 내려앉아요.'), 4200);
          later('pentecost', 1, 5400, () => h.toast(tr('🗣️ 먼 나라에서 온 이웃들이 모였어요. 여러 나라 말이 입에서 나와요!'), 3600));
          break;
        case 'greet':
        case 'all-hear':
          ringV.greet(i);
          greeted = { i, at: clock };
          chord([523.25, 659.25], 110);
          h.wave();
          if (ev.effect === 'all-hear') {
            ringV.setStage('table');
            h.hideToast();
            h.banner(tr('오순절 아침'), tr('🕊️ 이제 모두 알아들어요'), tr('다섯 나라 이웃이 한 밥상으로 모여요. 가운데로 돌아가요.'), 3800);
          }
          break;
        case 'one-table':
          ringV.setStage('end');
          chord([392, 523.25, 659.25, 783.99]);
          h.wave();
          break;

        case 'unchained':
          sneak = newSneak();
          last = null;
          freeAt = clock;
          yardV.setStage('sneak');
          h.sound.thud();
          h.look([YARD.x0, YARD.z]);
          h.banner(tr('저절로 열린 문'), tr('⛓️ 사슬이 스르르 풀렸어요'), tr('문지기가 코를 골 때만 걷고, 조용해지면 멈춰요.'), 3800);
          break;
        case 'gate-opens':
          yardV.setStage('gate');
          h.sound.noise('quake', 1.4);
          h.hideToast();
          h.toast(tr('🚪 아무도 밀지 않았는데 쇠문이 저절로 열려요!'), 3200);
          break;
        case 'light-gone':
          yardV.setStage('street');
          h.banner(tr('저절로 열린 문'), tr('✨ 길모퉁이에서 빛이 사라졌어요'), tr('꿈이 아니었어요! 친구들이 모인 집으로 가요.'), 3400);
          break;
        case 'rap':
        case 'come-out':
          raps = ev.kind === 'step' ? ev.done : 3;
          rapAt = clock;
          yardV.rap(raps);
          h.sound.thud();
          window.setTimeout(() => h.sound.thud(), 220);
          if (ev.effect === 'come-out') {
            yardV.setStage('end');
            chord([392, 493.88, 587.33, 783.99]);
            h.wave();
          } else {
            h.busy(2);
            h.toast(raps === 1 ? tr('🚪 똑똑. 안에서 발소리가 다가와요') : tr('🏃 너무 기쁜 나머지 문 여는 걸 잊고 뛰어 들어갔어요!'), 2600);
          }
          break;

        case 'pearl':
        case 'gates-open': {
          const n = CITY_GATES.findIndex((p) => p === ev.at);
          if (n >= 0) cityV.pass(n);
          h.sound.string(gateNote(ev.effect === 'gates-open' ? GATE_COUNT - 1 : ev.kind === 'step' ? ev.done - 1 : 0));
          if (ev.effect === 'gates-open') {
            for (const k of CITY_GATES.keys()) cityV.pass(k);
            cityV.setStage('open');
            h.banner(tr('새 하늘과 새 땅'), tr('🌇 열두 문이 모두 열렸어요'), tr('이 도시의 문은 닫히는 일이 없대요. 이제 분수에서 물길을 열어요.'), 3800);
          }
          break;
        }
        case 'river':
          cityV.setStage('river');
          h.sky(0.24);
          h.look([Math.cos((193 * Math.PI) / 180) * 12, Math.sin((193 * Math.PI) / 180) * 12]);
          h.banner(tr('새 하늘과 새 땅'), tr('🌳 물가에 생명나무가 자라요'), tr('열두 가지 열매가 열리고, 잎사귀는 아픈 이를 낫게 한대요.'), 3800);
          break;
        case 'leaf':
        case 'no-night': {
          const at = chapterDef('newcity').steps[2].targets.findIndex((p) => p === ev.at);
          if (at >= 0) cityV.leaf(at);
          chord([659.25, 783.99], 120);
          if (ev.effect === 'no-night') {
            cityV.setStage('day');
            h.sky(0.42);
            h.wave();
            chord([523.25, 659.25, 783.99, 1046.5], 170);
          } else h.toast(ev.kind === 'step' && ev.done === 1 ? tr('🍃 눈물이 그쳤어요. 얼굴이 환해져요') : tr('🍃 한 사람 남았어요'), 2000);
          break;
        }
      }
    },

    ok(run) {
      const n = facing(run);
      return n === null ? undefined : word(run) === n;
    },
    moving: () => null,
    pin(run, at) {
      if (isStep(run, 'pentecost', 1)) return facing(run, reach + 1) === null ? undefined : null;
      if (isStep(run, 'newcity', 0)) {
        const n = nextGate(CITY_GATES, run.done, at);
        return n === null ? null : CITY_GATES[n];
      }
      return undefined;
    },
    hint(run) {
      if (isStep(run, 'pentecost', 1)) {
        const got = T`통한 이웃 ${run.done.size}/${FAR_FRIENDS.length}`;
        const n = facing(run);
        if (n === null) return `${tr('🗣️ 먼 나라에서 온 이웃에게 가요')} · ${got}`;
        return `${word(run) === n ? tr('👋 지금이에요! 인사해요') : tr('🗣️ 같은 말이 나올 때까지 기다려요')} · ${got}`;
      }
      if (isStep(run, 'freed', 1)) {
        const loud = snoring(sneak.t);
        return loud === 0 ? tr('🤫 조용해요! 가만히 서요') : loud < 1 ? tr('😪 코 고는 소리가 잦아들어요') : tr('👣 드르렁! 지금 살금살금 걸어요');
      }
      return null;
    },
    meter(run) {
      if (!isStep(run, 'freed', 1)) return null;
      const loud = snoring(sneak.t);
      return { at: 0.12 + loud * 0.72, from: 0.4, to: 1, ok: loud > 0.35, ends: [tr('조용'), tr('드르렁')] };
    },
    // On tiptoe even when the run key is held.
    stride: (run) => (isStep(run, 'freed', 1) ? TIPTOE : null),
    view: () => null,
    says(key) {
      const out: Said[] = [];
      const say = (at: THREE.Vector3, text: string) => out.push({ at: [at.x, at.y, at.z], text });
      const run = running;
      if (key === 'pentecost' && run?.step === 1 && blown > 5) {
        const near = facing(run);
        if (near !== null) say(new THREE.Vector3(me[0], heightAt(...me) + 4.1, me[1]), FAR_FRIENDS[word(run)].hello);
        FAR_FRIENDS.forEach((f, i) => {
          if (!run.done.has(i)) say(ringV.mouth(i), f.hello);
          else if (greeted?.i === i && clock - greeted.at < 3) say(ringV.mouth(i), f.glad);
        });
      }
      if (key === 'freed' && run?.step === 1 && clock - freeAt > TITLE) {
        const loud = snoring(sneak.t);
        for (const i of [0, 1, 2, 3]) say(yardV.sleeper(i), loud === 0 ? '…' : loud < 1 ? tr('드르…') : i % 2 ? tr('쿠울…') : tr('드르렁!'));
      }
      if (key === 'freed' && raps && clock - rapAt < 3) say(yardV.maid(), [tr('누구세요? 어머, 베드로 목소리!'), tr('다들 들어 봐요! 베드로가 왔어요!'), tr('정말 베드로잖아!')][raps - 1]);
      return out;
    },

    tick(run, at, dt) {
      running = run;
      me = at;
      clock += dt;
      if (isStep(run, 'freed', 1)) {
        const step = Math.min(STEP, dt);
        const speed = last && step > 0 ? Math.hypot(at[0] - last[0], at[1] - last[1]) / step : 0;
        last = [...at];
        const was = sneak;
        sneak = sneakStep(was, speed > STILL, step);
        if (sneak.heard > was.heard) {
          yardV.stir();
          const x = stepBack(at[0], YARD.cell);
          last = [x, YARD.z];
          h.place([x, YARD.z], [YARD.x0, YARD.z]);
          h.toast(tr('😳 문지기가 뒤척여요! 빛이 얼른 가려 주었어요. 다시 코를 골면 걸어요'), 3000);
        }
      }
    },
    update(t, dt, at) {
      blown += dt;
      ringV.update(t, dt, at);
      yardV.update(t, dt, { me: at, loud: snoring(sneak.t) });
      cityV.update(t, dt, at);
      own.burn(Math.min(1, Math.max(0, (blown - 2.4) / 1.2)), t);
    },
  };
  return acts;
}
