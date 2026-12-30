/**
 * Scenes for the three stories in ways.ts: a house so full that four friends open its roof, a road
 * walked in a white glare, and a ship in a gale that ends on a friendly shore. Procedural meshes
 * only. The one inside the house and the voice on the road are never drawn, only as light.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { SEA_LEVEL, ZONES, heightAt } from './island';
import { bread, late, sparks, toward, warmLight } from './spring-view';
import { dot } from './story-after';
import { glow, swell } from './story-extra';
import { face, goTo, person, pool, someone, stand, type Walker } from './story-star';
import { ease, handLantern, lambert, mesh } from './story-view';
import {
  BONFIRE, BRIGHT_SPOT, CALLS, CROWD_EDGE, FULL_HOUSE, HELM, REST_MAT, ROOF_CORNERS, ROOF_HOLE, SICK_MAT, STRAIGHT_HOUSE, SWIMMERS, VOYAGE_PIER, WARY, WOOD, brink,
} from './story-ways';
import { ROPE } from './ways-play';

type Point = [number, number];
const clamp = (k: number) => Math.min(1, Math.max(0, k));
const UP = new THREE.Vector3(0, 1, 0);
const box = (w: number, h: number, d: number, color: string | THREE.Material, x = 0, y = 0, z = 0) => {
  const m = mesh(new THREE.BoxGeometry(w, h, d), typeof color === 'string' ? lambert(color) : color);
  m.position.set(x, y, z);
  return m;
};
/** Somebody sitting: a little lower, so the feet are hidden. */
const sit = (w: Walker, at: Point, to: Point, down = 0.35) => {
  stand(w.o, at);
  w.o.position.y -= down;
  face(w.o, to);
};

/* ------------------------------------------------ 지붕을 연 친구들 */

export type RoofStage = 'wait' | 'carry' | 'climb' | 'dig' | 'ropes' | 'down' | 'end' | 'mended';
export interface RoofView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: RoofStage): void;
  /** So many of the three mats of reed are off. */
  open(n: number): void;
  /** How much rope each corner has let out. */
  ropes(out: readonly number[]): void;
  /** One was let out too far: the mat swings. */
  swing(): void;
  /** Height of the roof. */
  readonly top: number;
  friend(): THREE.Vector3;
  crowd(): THREE.Vector3;
  update(t: number, dt: number, me: Point): void;
}

const HOLE = { hx: 1.35, hz: 1.1 } as const;

/** `colors`: of the rope at each corner, as on the screen. */
export function roofView(calm: boolean, colors: readonly string[]): RoofView {
  const g = new THREE.Group() as RoofView;
  const H = FULL_HOUSE;
  const base = heightAt(H.x, H.z) - 0.05;
  const top = base + H.high + 0.24;
  const clay = '#e2c9a0';

  const house = new THREE.Group();
  const wall = (x0: number, x1: number, z0: number, z1: number, y0 = 0, y1 = H.high as number, c = clay) => house.add(box(x1 - x0, y1 - y0, z1 - z0, c, (x0 + x1) / 2, base + (y0 + y1) / 2, (z0 + z1) / 2));
  const [x0, x1, z0, z1] = [H.x - H.hx, H.x + H.hx, H.z - H.hz, H.z + H.hz];
  wall(x0, x1, z0, z0 + 0.4);
  wall(x0, x1, z1 - 0.4, z1);
  wall(x0, x0 + 0.4, z0, z1);
  wall(x1 - 0.4, x1, z0, H.z - 1.1);
  wall(x1 - 0.4, x1, H.z + 1.1, z1);
  wall(x1 - 0.4, x1, H.z - 1.1, H.z + 1.1, 2.6);
  wall(x0, x1, z0, z1, 0, 0.12, '#cdb48a');
  // The flat roof, with a place left for the hole.
  const [a0, a1, b0, b1] = [ROOF_HOLE[0] - HOLE.hx, ROOF_HOLE[0] + HOLE.hx, ROOF_HOLE[1] - HOLE.hz, ROOF_HOLE[1] + HOLE.hz];
  const slab = (p: number, q: number, r: number, s: number) => wall(p, q, r, s, H.high, H.high + 0.24, '#d8bd92');
  slab(x0 - 0.2, x1 + 0.2, z0 - 0.2, b0);
  slab(x0 - 0.2, x1 + 0.2, b1, z1 + 0.2);
  slab(x0 - 0.2, a0, b0, b1);
  slab(a1, x1 + 0.2, b0, b1);
  for (const [p, q, r, s] of [[x0 - 0.2, x1 + 0.2, z0 - 0.2, z0 + 0.05], [x0 - 0.2, x0 + 0.05, z0, z1], [x1 - 0.05, x1 + 0.2, z0, z1]]) wall(p, q, r, s, H.high + 0.2, H.high + 0.6, '#ead6b2');
  for (const z of [-2.4, 2.4]) house.add(box(0.1, 0.8, 0.9, '#6b4a32', x1 + 0.02, base + 1.8, H.z + z));
  // Steps along the south side.
  for (let i = 0; i < 9; i++) wall(x1 - 0.4 - (i + 1) * 0.72, x1 - 0.4 - i * 0.72, z1, z1 + 1.5, -0.4, 0.38 * (i + 1), i % 2 ? '#d1b687' : '#dcc497');
  bake(house);
  g.add(house);

  const lids = [0, 1, 2].map((i) => {
    const lid = new THREE.Group();
    const w = (HOLE.hx * 2) / 3;
    lid.add(box(w - 0.04, 0.16, HOLE.hz * 2, '#b98d54'));
    for (let k = 0; k < 4; k++) lid.add(box(0.07, 0.06, HOLE.hz * 2 + 0.1, '#8d6536', -w / 2 + 0.12 + k * 0.21, 0.1));
    bake(lid);
    const home = new THREE.Vector3(a0 + w * (i + 0.5), top - 0.08, ROOF_HOLE[1]);
    lid.position.copy(home);
    g.add(lid);
    return { lid, home, off: 0 };
  });
  const shaft = late(glow('#ffe7a8', 7, 0));
  shaft.position.set(ROOF_HOLE[0], base + 1.6, ROOF_HOLE[1]);
  const doorGlow = late(pool(x1 + 1.2, H.z, 4.2, '#ffd58a'));
  doorGlow.material.opacity = 0.45;
  g.add(shaft, doorGlow);

  /* people */
  const people = new THREE.Group();
  const mat = new THREE.Group();
  mat.rotation.order = 'YXZ';
  const cloth = box(2.3, 0.12, 1.25, '#60a5fa');
  mat.add(cloth, box(0.35, 0.16, 1.1, '#f8fafc', -0.95, 0.1), box(2.3, 0.04, 0.16, '#fbbf24', 0, 0.09, 0.45), box(2.3, 0.04, 0.16, '#fbbf24', 0, 0.09, -0.45));
  const sick = someone(4, 1.05);
  sick.rotation.set(-Math.PI / 2, 0, Math.PI / 2, 'YXZ');
  sick.position.set(1.15, 0.36, 0);
  const lying = new THREE.Group();
  lying.add(sick);
  mat.add(lying);
  people.add(mat);
  const well = person(someone(4, 1.2));
  const roll = mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.5, 14).rotateZ(Math.PI / 2), lambert('#60a5fa'));
  roll.position.set(0, 2.05, 0.75);
  well.o.add(roll);
  people.add(well.o);
  const three = [0, 2, 5].map((k) => {
    const w = person(someone(k));
    people.add(w.o);
    return w;
  });
  const lines = ROOF_CORNERS.map((_, i) => {
    const r = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 5), lambert(colors[i]), false);
    people.add(r);
    return r;
  });
  // In front of the door they stand shoulder to shoulder; at the end they make way.
  const folk = Array.from({ length: 9 }, (_, i) => {
    const w = person(someone([1, 3, 0, 5, 2, 4, 1, 0, 3][i], i % 4 === 2 ? 0.95 : 1.15));
    people.add(w.o);
    const row = Math.floor(i / 3);
    const at: Point = [x1 + 1.3 + row * 1.35, H.z - 1.7 + (i % 3) * 1.7 + (row % 2) * 0.35];
    const side = i % 2 ? 1 : -1;
    return { w, at, aside: [x1 + 1.5 + (i >> 1) * 1.35, H.z + side * (3.1 + (i % 3) * 0.3)] as Point };
  });
  const inside = Array.from({ length: 6 }, (_, i) => {
    const w = person(someone([2, 4, 1, 3, 0, 5][i], 1.05));
    const a = 0.5 + (i / 6) * Math.PI * 2;
    sit(w, [ROOF_HOLE[0] + Math.cos(a) * 2.7, ROOF_HOLE[1] + Math.sin(a) * 2.35], ROOF_HOLE, 0.25);
    people.add(w.o);
    return w;
  });
  const light = warmLight(0.9);
  light.position.set(ROOF_HOLE[0] - 1.9, base + 0.1, ROOF_HOLE[1]);
  people.add(light);
  const joy = sparks(calm ? 6 : 18);
  people.add(joy);

  let stage: RoofStage = 'wait';
  let since = 0;
  let removed = 0;
  let sway = 99;
  let depth: number[] = [0, 0, 0, 0];
  const shown = [0, 0, 0, 0];
  const at = new THREE.Vector3();
  const v = new THREE.Vector3();
  const q = new THREE.Vector3();
  let turn = 0;
  Object.defineProperty(g, 'top', { value: top });
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.open = (n) => (removed = n);
  g.ropes = (out) => (depth = [...out]);
  g.swing = () => (sway = 0);
  g.friend = () => (well.o.visible ? well.o.position.clone().setY(well.o.position.y + 3.6) : mat.position.clone().setY(mat.position.y + 1.5));
  g.crowd = () => folk[4].w.o.position.clone().setY(folk[4].w.o.position.y + 3.4);
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'wait' || s === 'mended') {
      removed = 0;
      depth = [0, 0, 0, 0];
      shown.fill(0);
      for (const l of lids) {
        l.off = 0;
        l.lid.position.copy(l.home);
        l.lid.rotation.set(0, 0, 0);
      }
      stand(mat, SICK_MAT);
      mat.position.y += 0.2;
      mat.rotation.set(0, turn = 0.5, 0);
      three.forEach((w, i) => {
        stand(w.o, [SICK_MAT[0] + [-1.9, 0.2, 1.8][i], SICK_MAT[1] + [-1, -1.8, -0.9][i]]);
        face(w.o, SICK_MAT);
      });
      for (const f of folk) {
        stand(f.w.o, f.at);
        face(f.w.o, [x1, H.z]);
      }
    }
    if (s === 'down') stand(well.o, [x1 - 1.6, H.z]);
    well.o.visible = s === 'down' || s === 'end';
    mat.visible = lying.visible = s !== 'end' && s !== 'mended';
  };
  g.setActive(false);
  g.setStage('wait');

  g.update = (t, dt, me) => {
    since += dt;
    sway += dt;
    lids.forEach((l, i) => {
      l.off = toward(l.off, removed > i ? 1 : 0, dt / 0.7);
      if (l.off <= 0) return;
      const k = ease(l.off);
      l.lid.position.set(l.home.x - k * (2.6 - i * 0.3), l.home.y + Math.sin(k * Math.PI) * 1.4 + 0.1 * k * (i + 1), l.home.z - k * 2.5);
      l.lid.rotation.set(0, k * 0.4, 0);
    });
    shaft.material.opacity = toward(shaft.material.opacity, stage === 'ropes' || stage === 'down' || stage === 'end' ? 0.6 : removed * 0.15, dt * 0.8);
    if (!people.parent) return;
    light.shine(stage === 'down' ? 1.5 : 1, t);
    joy.step(dt);

    // Carried: the mat follows the walker, a friend at each of the other corners.
    if (stage === 'carry') {
      const d = Math.hypot(me[0] - mat.position.x, me[1] - mat.position.z);
      if (d > 0.4) {
        const want = Math.atan2(-(me[1] - mat.position.z), me[0] - mat.position.x);
        turn += Math.atan2(Math.sin(want - turn), Math.cos(want - turn)) * Math.min(1, dt * 5);
      }
      const goal: Point = [me[0] - Math.cos(turn) * 1.9, me[1] + Math.sin(turn) * 1.9];
      const moved = Math.hypot(goal[0] - mat.position.x, goal[1] - mat.position.z);
      mat.position.set(goal[0], toward(mat.position.y, heightAt(...goal) + 1.35, dt * 3), goal[1]);
      mat.rotation.set(0, turn, 0);
      three.forEach((w, i) => {
        const [lx, lz] = [[-1.2, -1.15], [-1.2, 1.15], [0.5, 1.25]][i];
        stand(w.o, [goal[0] + lx * Math.cos(turn) + lz * Math.sin(turn), goal[1] - lx * Math.sin(turn) + lz * Math.cos(turn)]);
        w.o.rotation.y = turn + Math.PI / 2;
        w.move(t + i, Math.min(9, moved / Math.max(dt, 1e-3)));
      });
    }
    if (stage === 'climb' || stage === 'dig' || stage === 'ropes') {
      three.forEach((w, i) => {
        const [x, z] = ROOF_CORNERS[i + 1];
        w.o.position.set(x, top, z);
        face(w.o, ROOF_HOLE);
        w.move(t + i, 0, stage === 'dig' && i === 1 ? 1 : 0);
      });
    }
    const hung = stage === 'climb' || stage === 'dig' || stage === 'ropes';
    lines.forEach((l) => (l.visible = hung));
    if (hung) {
      depth.forEach((d, i) => (shown[i] = toward(shown[i], d, dt * 2.6)));
      const low = shown.reduce((a, b) => a + b, 0) / 4 / ROPE;
      const y = stage === 'ropes' || stage === 'dig' ? top + 1.1 - low * (H.high + 0.95) : top + 1.1;
      // Corner 0 is east and south, going round toward the north.
      const per = (H.high + 0.95) / ROPE;
      const tipZ = ((shown[0] + shown[3] - shown[1] - shown[2]) / 2) * per;
      const tipX = ((shown[0] + shown[1] - shown[2] - shown[3]) / 2) * per;
      const wild = sway < 1.4 && !calm ? Math.sin(sway * 13) * 0.16 * (1 - sway / 1.4) : 0;
      mat.position.set(ROOF_HOLE[0], y, ROOF_HOLE[1]);
      mat.rotation.set(Math.atan2(tipZ, 1.6) * 0.45 + wild, 0, -Math.atan2(tipX, 2.4) * 0.45);
      mat.updateMatrixWorld();
      lines.forEach((l, i) => {
        const [hx, hz] = ROOF_CORNERS[i];
        at.set(hx * 0.82 + ROOF_HOLE[0] * 0.18, top + 1.55, hz * 0.82 + ROOF_HOLE[1] * 0.18);
        mat.localToWorld(v.set(i < 2 ? 1.05 : -1.05, 0.05, i === 0 || i === 3 ? 0.58 : -0.58));
        l.position.copy(at).lerp(v, 0.5);
        l.scale.y = at.distanceTo(v);
        l.quaternion.setFromUnitVectors(UP, q.copy(v).sub(at).normalize());
      });
    }
    // On the floor he sits up, stands, and walks out by the front door.
    if (stage === 'down') {
      lying.visible = since < 1.3;
      mat.visible = since < 2;
      well.o.visible = since > 1.3;
      if (since > 1.3 && since < 1.3 + dt * 1.5) {
        stand(well.o, ROOF_HOLE);
        joy.burst(at.set(ROOF_HOLE[0], base + 1.4, ROOF_HOLE[1]));
      }
      roll.visible = since > 2;
      three.forEach((w, i) => {
        w.o.position.y = top;
        w.move(t + i, 0, since > 1.6 ? 1 : 0);
      });
      folk.forEach((f, i) => since > 2 && goTo(f.w, f.aside, t, dt, 3.4) && (face(f.w.o, [x1, H.z]), f.w.move(t + i, 0, 0)));
    }
    if ((stage === 'down' && since > 2.4) || stage === 'end') {
      const to: Point = [CROWD_EDGE[0] - 4.2, H.z];
      if (goTo(well, to, t, dt, 3.6)) {
        face(well.o, me);
        well.move(t, 0, 1);
      }
      if (stage === 'end') {
        three.forEach((w, i) => {
          if (since < dt * 1.5) stand(w.o, [ROOF_HOLE[0] + 6 + i, H.z + 7]);
          if (goTo(w, [to[0] + 1 + i * 0.4, to[1] + 2.2 - i * 2.1], t, dt, 6)) (face(w.o, [to[0], to[1]]), w.move(t + i, 0, 1));
        });
        folk.forEach((f, i) => goTo(f.w, f.aside, t, dt, 4) && (face(f.w.o, to), f.w.move(t + i, 0, i % 2 ? 1 : 0)));
      }
    } else if (stage !== 'down') folk.forEach((f, i) => f.w.move(t + i * 0.7, 0));
    inside.forEach((w, i) => w.move(t + i * 0.9, 0, stage === 'down' && since > 1.6 ? 1 : 0));
  };
  return g;
}

/* ------------------------------------------------ 눈부신 길 */

export type RoadStage = 'walk' | 'led' | 'rest' | 'sees' | 'end' | 'left';
export interface BrightView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: RoadStage): void;
  greet(i: number): void;
  /** Who calls, and where they stand. */
  caller(): THREE.Vector3;
  visitor(): THREE.Vector3;
  mouth(i: number): THREE.Vector3;
  update(t: number, dt: number, now: { me: Point; call: number }): void;
}

export function brightView(calm: boolean): BrightView {
  const g = new THREE.Group() as BrightView;
  const H = STRAIGHT_HOUSE;
  const y = heightAt(H.x, H.z) - 0.05;
  const west = H.x - H.hx;

  const house = new THREE.Group();
  house.add(box(H.hx * 2, 3.2, H.hz * 2, '#efe2c8', H.x, y + 1.6, H.z), box(H.hx * 2 + 0.5, 0.3, H.hz * 2 + 0.5, '#c98d5b', H.x, y + 3.35, H.z));
  house.add(box(0.12, 2.3, 1.3, '#7c4a2d', west - 0.03, y + 1.15, H.z - 1.7), box(0.12, 0.9, 1.1, '#5b3a22', west - 0.03, y + 1.9, H.z + 1.5));
  // An awning in front, with a mat and a jug under it.
  for (const s of [-1, 1]) house.add(box(0.16, 2.7, 0.16, '#8a5a35', west - 4.4, y + 1.3, H.z + s * 2.6));
  for (let i = 0; i < 7; i++) {
    const s = box(4.6, 0.07, 0.8, i % 2 ? '#fef3c7' : '#f97316', west - 2.2, y + 2.95, H.z - 2.4 + i * 0.8);
    s.rotation.z = 0.12;
    house.add(s);
  }
  const jug = mesh(new THREE.SphereGeometry(0.34, 12, 9), lambert('#b45309'));
  jug.position.set(west - 0.8, y + 0.35, H.z + 2.4);
  house.add(jug);
  const rug = mesh(new THREE.CylinderGeometry(1.25, 1.3, 0.12, 20), lambert('#a78bfa'));
  rug.position.set(REST_MAT[0] + 1.3, y + 0.1, REST_MAT[1]);
  house.add(rug);
  // Pale stones along the road to the house.
  const way: Point[] = [[82, 651], BRIGHT_SPOT, ...CALLS];
  for (let i = 1; i < way.length; i++) {
    const [a, b] = [way[i - 1], way[i]];
    const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 1.9);
    for (let k = 0; k < n; k++) {
      const s = mesh(new THREE.CylinderGeometry(0.42 + dot(i * 9 + k, 1) * 0.22, 0.6, 0.1, 7), lambert(k % 2 ? '#e7e0d0' : '#d6cdb8'), false);
      stand(s, [a[0] + ((b[0] - a[0]) * k) / n + (dot(i * 9 + k, 2) - 0.5), a[1] + ((b[1] - a[1]) * k) / n + (dot(i * 9 + k, 3) - 0.5)]);
      s.position.y += 0.04;
      house.add(s);
    }
  }
  bake(house);
  g.add(house);
  const lamp = late(glow('#ffc870', 4.5, 0.5));
  lamp.position.set(west - 0.6, y + 2.3, H.z);
  g.add(lamp);

  const people = new THREE.Group();
  const guide = person(someone(5));
  const other = person(someone(3));
  const ananias = person(someone(4));
  const light = warmLight(0.7);
  people.add(guide.o, other.o, ananias.o, light);
  const sun = glow('#fffbe6', 40, 0);
  sun.position.set(BRIGHT_SPOT[0] + 8, heightAt(...BRIGHT_SPOT) + 16, BRIGHT_SPOT[1]);
  people.add(late(sun));
  const wary = WARY.map((at, i) => {
    const w = person(someone([2, 0, 1][i]));
    people.add(w.o);
    const back: Point = [at[0] + [1.6, -1.6, 1.4][i], at[1] + [-1.8, 1.9, 1.8][i]];
    return { w, at, back, met: -1 };
  });
  // What had covered the eyes comes off like small scales.
  const scales = sparks(calm ? 5 : 16);
  people.add(scales);

  let stage: RoadStage = 'walk';
  let since = 0;
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'walk') {
      stand(guide.o, [86, 653]);
      stand(other.o, [85, 648.6]);
      stand(ananias.o, [128, 640]);
      for (const p of wary) {
        p.met = -1;
        stand(p.w.o, p.at);
      }
    }
    if (s === 'sees') scales.burst(new THREE.Vector3(REST_MAT[0], y + 2, REST_MAT[1]));
  };
  g.greet = (i) => (wary[i].met = 0);
  g.caller = () => guide.o.position.clone().setY(guide.o.position.y + 3.7);
  g.visitor = () => ananias.o.position.clone().setY(ananias.o.position.y + 3.7);
  g.mouth = (i) => wary[i].w.o.position.clone().setY(wary[i].w.o.position.y + 3.7);
  g.setActive(false);
  g.setStage('walk');

  g.update = (t, dt, { me, call }) => {
    since += dt;
    if (!people.parent) return;
    sun.material.opacity = toward(sun.material.opacity, stage === 'led' && since < 2.5 ? 1 : 0, dt * 1.6);
    if (stage === 'walk') {
      const near = Math.hypot(me[0] - guide.o.position.x, me[1] - guide.o.position.z);
      const lead: Point = [Math.min(BRIGHT_SPOT[0] - 1, me[0] + 2), 653];
      if (near > 1.2 && goTo(guide, lead, t, dt, 8)) (face(guide.o, me), guide.move(t, 0));
      if (goTo(other, [Math.min(BRIGHT_SPOT[0] - 3, me[0] - 1), 648.6], t, dt, 8)) other.move(t, 0);
    }
    if (stage === 'led') {
      const to = CALLS[Math.min(call, CALLS.length - 1)];
      // Beside the place, so there is room for the walker.
      if (goTo(guide, [to[0] + 1.2, to[1] + (call % 2 ? -1 : 1)], t, dt, 8.5)) (face(guide.o, me), guide.move(t, 0, 1));
      if (goTo(other, [me[0] - 2.6, me[1] + 1.6], t, dt, 7)) other.move(t, 0);
    }
    if (stage === 'rest' || stage === 'sees' || stage === 'end') {
      if (goTo(guide, [REST_MAT[0] + 1.6, REST_MAT[1] + 3.2], t, dt, 5)) (face(guide.o, me), guide.move(t, 0));
      if (goTo(other, [REST_MAT[0] + 3, REST_MAT[1] - 3], t, dt, 5)) (face(other.o, me), other.move(t, 0));
      const come = stage !== 'rest' || since > 3.6;
      if (come && goTo(ananias, stage === 'end' ? [127, 645.4] : [REST_MAT[0] - 2.1, REST_MAT[1] - 0.5], t, dt, 5)) (face(ananias.o, me), ananias.move(t, 0, stage === 'end' ? 1 : 0));
      else if (!come) ananias.move(t, 0);
    }
    light.position.copy(ananias.o.position);
    light.shine(stage === 'rest' && since > 3.6 ? 0.8 : stage === 'sees' && since < 3 ? 1.2 : 0, t);
    scales.step(dt);
    wary.forEach((p, i) => {
      if (p.met >= 0) p.met += dt;
      const near = Math.hypot(me[0] - p.at[0], me[1] - p.at[1]) < 9;
      // They keep a few steps away until they are greeted.
      const to: Point = stage === 'end' ? [127.5 + i * 1.5, 649.5 + (i % 2)] : p.met < 0 && near ? p.back : p.at;
      if (!goTo(p.w, to, t, dt, 3)) return;
      face(p.w.o, me);
      p.w.move(t + i, 0, p.met >= 0 && (p.met < 2.4 || stage === 'end') ? 1 : 0);
    });
  };
  return g;
}

/* ------------------------------------------------ 바울의 배 */

export type ShipStage = 'pier' | 'aboard' | 'gale' | 'calm' | 'swim' | 'fire' | 'end' | 'left';
export interface VoyageView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: ShipStage): void;
  /** -1 … 1: how far the bow has swung round. */
  lean(turn: number): void;
  splash(): void;
  /** Where whoever holds the helm stands, on the rolling deck. */
  helm(): THREE.Vector3;
  paul(): THREE.Vector3;
  save(i: number): void;
  wood(n: number): void;
  swimmer(i: number): THREE.Vector3;
  update(t: number, dt: number, me: Point): void;
}

const DECK = ZONES.gale.y - SEA_LEVEL;
/** A big ship, bow to +x, its deck at the height of the zone when it lies at sea level. */
function bigShip(): THREE.Group {
  const s = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-8.6, 3);
  shape.lineTo(4, 3.4);
  shape.quadraticCurveTo(8.4, 2.8, 10.4, 0);
  shape.quadraticCurveTo(8.4, -2.8, 4, -3.4);
  shape.lineTo(-8.6, -3);
  shape.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: false }).rotateX(-Math.PI / 2), lambert('#7a4a2a'));
  hull.position.y = DECK - 3.05;
  const deck = mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), lambert('#d8b684'));
  deck.position.y = DECK;
  s.add(hull, deck);
  for (let i = 0; i < 10; i++) s.add(box(0.07, 0.02, 5.8, '#b28a59', -7.8 + i * 1.5, DECK + 0.01));
  for (const k of [-1, 1]) {
    s.add(box(12.8, 0.18, 0.18, '#a16207', -2.2, DECK + 1, k * 3.2), box(12.8, 0.4, 0.1, '#f5e3bf', -2.2, DECK - 0.55, k * 3.25));
    for (let i = 0; i < 6; i++) s.add(box(0.16, 1, 0.16, '#7a4a2a', -8.3 + i * 2.45, DECK + 0.5, k * 3.15));
  }
  const mast = mesh(new THREE.CylinderGeometry(0.2, 0.28, 11, 9), lambert('#6b4a32'));
  mast.position.set(2.6, DECK + 5.5, 0);
  const yard = mesh(new THREE.CylinderGeometry(0.12, 0.12, 7, 7).rotateX(Math.PI / 2), lambert('#6b4a32'));
  yard.position.set(2.6, DECK + 9, 0);
  const furled = mesh(new THREE.CylinderGeometry(0.34, 0.34, 6.4, 9).rotateX(Math.PI / 2), lambert('#f5ead0'));
  furled.position.set(2.6, DECK + 8.7, 0);
  s.add(mast, yard, furled);
  // The bench by the mast, with bread for later.
  s.add(box(1.4, 0.5, 2.2, '#a9744f', 0.9, DECK + 0.25, 0));
  return bake(s);
}

export function voyageView(calm: boolean): VoyageView {
  const g = new THREE.Group() as VoyageView;
  const Z = ZONES.gale;

  /* at the pier: only while the story has not left */
  const docked = bigShip();
  docked.position.set(VOYAGE_PIER[0] + 19, SEA_LEVEL, VOYAGE_PIER[1]);
  docked.scale.setScalar(0.9);
  docked.rotation.y = 0.12;
  const plank = box(9, 0.14, 1.3, '#a9744f', VOYAGE_PIER[0] + 6.6, heightAt(...VOYAGE_PIER) + 0.55, VOYAGE_PIER[1]);
  plank.rotation.z = 0.12;
  g.add(docked, plank);

  /* out at sea */
  const sea = new THREE.Group();
  const ship = new THREE.Group();
  ship.add(bigShip());
  ship.position.set(Z.x, SEA_LEVEL, Z.z);
  const oar = new THREE.Group();
  oar.add(box(0.14, 2.4, 0.14, '#5b3a22', 0, 0.7), box(1.6, 0.12, 0.12, '#5b3a22', 0.7, 1.55), box(0.12, 1.3, 0.7, '#7a4a2a', -0.9, -1.2));
  oar.position.set(HELM[0] - Z.x - 1.6, DECK, 0);
  const loaves = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const b = bread(0.24);
    b.position.set(0.9 + (i % 2) * 0.4 - 0.2, DECK + 0.6, -0.8 + i * 0.4);
    loaves.add(b);
  }
  const paul = person(someone(4));
  const crew = [2, 1, 3, 0, 5].map((k, i) => {
    const w = person(someone(k, 1.1));
    w.o.position.set([-1.6, 3.9, -2.6, 4.2, 1][i], DECK, [2.3, 1.9, -2.3, -1.9, 2.4][i]);
    w.o.rotation.y = Math.PI / 2;
    ship.add(w.o);
    return w;
  });
  paul.o.position.set(-0.6, DECK, -2.1);
  paul.o.rotation.y = 0;
  const lantern = handLantern();
  lantern.position.set(2.6, DECK + 2.6, 0.45);
  const lampGlow = late(glow('#ffc870', 9, 0.6));
  lampGlow.position.set(2.6, DECK + 2.7, 0.5);
  ship.add(oar, loaves, paul.o, lantern, lampGlow);
  const WAVES = 24;
  const waves = Array.from({ length: WAVES }, (_, i) => {
    const w = swell(1.3 + dot(i, 1) * 1.1);
    sea.add(w);
    return { w, x: dot(i, 2) * 90, z: (dot(i, 3) - 0.5) * 62, deep: 0 };
  });
  const spray = sparks(calm ? 5 : 16);
  sea.add(ship, spray);

  /* the shore: the broken ship stays, and a ring of stones */
  const wreck = new THREE.Group();
  const bowAt = brink(291, -9);
  const bow = bigShip();
  bow.rotation.set(0.32, 2.1, 0.16);
  bow.position.set(bowAt[0], SEA_LEVEL - 1.7, bowAt[1]);
  wreck.add(bow);
  for (let i = 0; i < 9; i++) {
    const at = brink(249 + i * 5, 2 - dot(i, 1) * 4);
    const p = box(1.8 + dot(i, 2) * 1.4, 0.12, 0.42, i % 2 ? '#a9744f' : '#7a4a2a', at[0], Math.max(SEA_LEVEL, heightAt(...at)) + 0.1, at[1]);
    p.rotation.y = dot(i, 3) * 3;
    wreck.add(p);
  }
  const pit = new THREE.Group();
  const fy = heightAt(...BONFIRE);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s = mesh(new THREE.DodecahedronGeometry(0.34), lambert(i % 2 ? '#9ca3af' : '#7c8594'));
    s.position.set(BONFIRE[0] + Math.cos(a) * 1.25, fy + 0.12, BONFIRE[1] + Math.sin(a) * 1.25);
    pit.add(s);
  }
  bake(pit);
  const logs = Array.from({ length: WOOD }, (_, i) => {
    const l = mesh(new THREE.CylinderGeometry(0.15, 0.17, 1.9, 8), lambert('#6b4226'));
    l.rotation.set(1.05, (i / WOOD) * Math.PI * 2, 0, 'YXZ');
    l.position.set(BONFIRE[0], fy + 0.45, BONFIRE[1]);
    pit.add(l);
    return l;
  });
  const flames = [0, 1, 2, 3].map((i) => {
    const f = mesh(new THREE.ConeGeometry(0.42 - i * 0.05, 1.7 - i * 0.2, 9).translate(0, 0.75, 0), new THREE.MeshBasicMaterial({ color: ['#fb923c', '#fbbf24', '#f97316', '#fde68a'][i], transparent: true, opacity: 0.85 }), false);
    f.position.set(BONFIRE[0] + Math.cos(i * 2.1) * 0.25, fy + 0.3, BONFIRE[1] + Math.sin(i * 2.1) * 0.25);
    pit.add(f);
    return f;
  });
  const warm = late(pool(BONFIRE[0], BONFIRE[1], 9, '#ffb866'));
  const halo = late(glow('#ffb55e', 9, 0.5));
  halo.position.set(BONFIRE[0], fy + 1.4, BONFIRE[1]);
  g.add(wreck, pit, warm, halo);

  const shore = new THREE.Group();
  const swimmers = SWIMMERS.map((to, i) => {
    const w = person(someone([2, 1, 3, 0][i]));
    const board = box(2.2, 0.16, 0.8, '#a9744f');
    shore.add(w.o, board);
    const a = Math.PI * (0.13 + i * 0.2);
    return { w, board, to, from: [to[0] + (i - 1.5) * 1.5, to[1] + 15] as Point, seat: [BONFIRE[0] + Math.cos(a) * 3.7, BONFIRE[1] + Math.sin(a) * 3.4] as Point, saved: false };
  });
  const paul2 = person(someone(4));
  shore.add(paul2.o);
  const hosts = [5, 1, 0, 3].map((k, i) => {
    const w = person(someone(k, i % 2 ? 1.2 : 1.1));
    const a = Math.PI * (1.24 + i * 0.21);
    shore.add(w.o);
    return { w, from: [BONFIRE[0] - 12 + i * 8, BONFIRE[1] - 22] as Point, to: [BONFIRE[0] + Math.cos(a) * 3.9, BONFIRE[1] + Math.sin(a) * 3.6] as Point };
  });

  let stage: ShipStage = 'pier';
  let since = 0;
  let turn = 0;
  let shown = 0;
  let burning = 0;
  let fire = 0;
  let on = false;
  const v = new THREE.Vector3();
  const show = () => {
    const out = stage === 'aboard' || stage === 'gale' || stage === 'calm';
    docked.visible = plank.visible = stage === 'pier';
    wreck.visible = stage === 'swim' || stage === 'fire' || stage === 'end' || stage === 'left';
    pit.visible = wreck.visible;
    if (on && out) g.add(sea);
    else sea.removeFromParent();
    if (on && !out && stage !== 'pier') g.add(shore);
    else shore.removeFromParent();
  };
  g.setActive = (is) => {
    on = is;
    show();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'pier') {
      turn = shown = burning = fire = 0;
      for (const x of swimmers) x.saved = false;
    }
    if (s === 'left') burning = fire = WOOD * 0.4;
    if (s === 'swim') {
      for (const x of swimmers) stand(x.w.o, x.from);
      stand(paul2.o, [BONFIRE[0] + 5, BONFIRE[1] + 5]);
      for (const x of hosts) stand(x.w.o, x.from);
    }
    show();
  };
  g.lean = (k) => (turn = k);
  g.splash = () => spray.burst(v.set(Z.x + 4, SEA_LEVEL + DECK + 0.6, Z.z + Math.sign(shown || 1) * -2.6).clone());
  g.helm = () => ship.localToWorld(v.set(HELM[0] - Z.x, DECK, 0)).clone();
  g.paul = () => (sea.parent ? paul.o.getWorldPosition(v).clone().setY(v.y + 3.7) : paul2.o.position.clone().setY(paul2.o.position.y + 3.7));
  g.save = (i) => (swimmers[i].saved = true);
  g.wood = (n) => (burning = n);
  g.swimmer = (i) => swimmers[i].w.o.position.clone().setY(swimmers[i].w.o.position.y + 3.5);
  g.setActive(false);
  g.setStage('pier');

  g.update = (t, dt, me) => {
    since += dt;
    if (docked.visible) {
      docked.position.y = SEA_LEVEL + Math.sin(t * 0.9) * 0.1;
      docked.rotation.z = Math.sin(t * 0.7) * 0.015;
    }
    if (sea.parent) {
      const wild = stage === 'gale' ? 1 : stage === 'aboard' ? 0.25 : 0.2;
      shown += (turn - shown) * Math.min(1, dt * 5);
      const roll = stage === 'gale' ? 1 : 0;
      ship.rotation.set(roll * (shown * 0.22 + (calm ? 0 : Math.sin(t * 1.7) * 0.04)), -shown * 0.5 * roll, roll * (calm ? 0 : Math.sin(t * 1.25) * 0.05));
      ship.position.y = SEA_LEVEL + roll * (calm ? 0 : Math.sin(t * 1.25 + 1) * 0.35);
      ship.updateMatrixWorld();
      oar.rotation.y = -shown * 0.6;
      waves.forEach((w, i) => {
        // They come from ahead and pass along the sides, never over the deck.
        const x = Z.x + 45 - ((w.x + t * (stage === 'gale' ? 9 : 4)) % 90);
        const beside = Math.abs(w.z) < 8 && x - Z.x > -14 && x - Z.x < 17;
        w.deep = toward(w.deep, beside ? 1 : 0, dt * 2.5);
        w.w.position.set(x, SEA_LEVEL - 0.5 + Math.sin(t * 1.4 + i) * 0.35 * wild - (1 - wild) * 0.7 - w.deep * 3, Z.z + w.z);
      });
      crew.forEach((w, i) => w.move(t + i, 0, stage === 'calm' && since > 1 ? 1 : 0));
      paul.move(t, 0, stage === 'calm' ? 1 : 0);
      spray.step(dt);
    }
    if (pit.visible) {
      fire = toward(fire, burning, dt * 1.4);
      logs.forEach((l, i) => (l.visible = burning > i * (stage === 'left' ? 0.3 : 1)));
      const k = fire / WOOD;
      flames.forEach((f, i) => {
        f.visible = k > 0.02;
        f.scale.setScalar((0.35 + k * 0.95) * (calm ? 1 : 1 + Math.sin(t * (8 + i) + i * 2) * 0.12));
      });
      warm.material.opacity = 0.65 * k;
      halo.material.opacity = 0.65 * k;
    }
    warm.visible = halo.visible = pit.visible;
    if (!shore.parent) return;
    swimmers.forEach((s, i) => {
      if (!s.saved) {
        const k = ease(clamp(since / 5 - i * 0.12));
        const [x, z] = [s.from[0] + (s.to[0] - s.from[0]) * k, s.from[1] + (s.to[1] - s.from[1]) * k];
        const ground = heightAt(x, z);
        const water = ground < SEA_LEVEL;
        s.w.o.position.set(x, Math.max(ground, SEA_LEVEL - 1.1 + (calm ? 0 : Math.sin(t * 2 + i) * 0.12)), z);
        face(s.w.o, k < 1 ? [x, z - 5] : me);
        s.w.move(t + i, k < 1 ? 3 : 0, k >= 1 ? 1 : 0);
        s.board.visible = water;
        s.board.position.set(x, SEA_LEVEL + 0.12, z - 1);
      } else {
        s.board.visible = false;
        if (goTo(s.w, s.seat, t, dt, 5)) (face(s.w.o, BONFIRE), s.w.move(t + i, 0, stage === 'end' && i % 2 ? 1 : 0));
      }
    });
    if (goTo(paul2, [BONFIRE[0] + 3.9, BONFIRE[1] + 0.6], t, dt, 5)) (face(paul2.o, BONFIRE), paul2.move(t, 0, stage === 'end' ? 1 : 0));
    hosts.forEach((h, i) => {
      h.w.o.visible = stage === 'fire' || stage === 'end';
      if (!h.w.o.visible) return;
      // They come out of the dark one after the other when they see the fire.
      if ((stage === 'end' || burning >= i) && goTo(h.w, h.to, t, dt, 7)) (face(h.w.o, BONFIRE), h.w.move(t + i * 0.7, 0, stage === 'end' ? (i % 2 ? 2 : 1) : 0));
      else h.w.move(t, 0);
    });
  };
  return g;
}
