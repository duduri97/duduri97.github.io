/**
 * Scenes for the three stories after the lake: a ring of friends in a sudden wind, a yard with
 * sleepers and a gate that opens by itself, and a city of twelve gates coming down on the plaza.
 * Procedural meshes only. The one who leads the way out and the brightness of the city are never
 * drawn as a person, only as light.
 */
import * as THREE from 'three';
import { animal } from './animals';
import { bake } from './batch';
import { makeCharacter, type Character } from './characters';
import { heightAt } from './island';
import { GEMS } from './acts-play';
import { bread, late, sparks, toward, warmLight } from './spring-view';
import { CITY_GATES, FAR_FRIENDS, FRIENDS_DOOR, GATE_RING, RING, RIVER, SAD, STREET, YARD, YARD_BOXES } from './story-acts';
import { dot } from './story-after';
import { glow } from './story-extra';
import { face, goTo, person, pool, soft, someone, stand, type Walker } from './story-star';
import { ease, lambert, mesh } from './story-view';

type Point = [number, number];
const clamp = (k: number) => Math.min(1, Math.max(0, k));
const round = ([x, z]: readonly [number, number], r: number, a: number): Point => [x + Math.cos(a) * r, z + Math.sin(a) * r];
/** Height of a flame over the feet of someone of the usual size. */
const OVER_HEAD = 3.25;

/* ------------------------------------------------ 오순절 아침 */

export interface Flame extends THREE.Group {
  /** 0 out … 1 burning. */
  burn(k: number, t: number): void;
}
/** A small friendly flame, with its glow. */
export function flame(): Flame {
  const g = new THREE.Group() as Flame;
  const drop = (r: number, h: number, color: string) => {
    const pts = [[0, 0], [0.7, 0.12], [1, 0.32], [0.72, 0.6], [0.3, 0.84], [0, 1]].map(([x, y]) => new THREE.Vector2(x * r, y * h));
    return mesh(new THREE.LatheGeometry(pts, 12), new THREE.MeshBasicMaterial({ color }), false);
  };
  const outer = drop(0.2, 0.68, '#fb923c');
  const inner = drop(0.12, 0.4, '#fef08a');
  inner.position.set(0, 0.03, 0);
  outer.material = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0.82, depthWrite: false });
  const halo = glow('#fdba74', 1.9, 0.6);
  halo.position.y = 0.28;
  g.add(inner, outer, halo);
  g.burn = (k, t) => {
    g.visible = k > 0.01;
    if (!g.visible) return;
    const lick = 1 + Math.sin(t * 9) * 0.08;
    g.scale.set(k, k * lick, k);
    halo.material.opacity = 0.6 * k;
  };
  g.burn(0, 0);
  return g;
}

export type RingStage = 'wait' | 'wind' | 'table' | 'end';
export interface PentecostView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: RingStage): void;
  greet(i: number): void;
  /** Where the words of neighbour `i` appear. */
  mouth(i: number): THREE.Vector3;
  update(t: number, dt: number, me: Point): void;
}

const CLOTHS = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#c084fc'];
/** From five places, dressed five ways. */
const FROM_FAR: Parameters<typeof makeCharacter>[] = [
  ['hanbok', { top: '#dbeafe', bottom: '#1e40af', accent: '#f8fafc', skin: '#ffe4cf', hair: '#b45309' }],
  ['cat', { top: '#fde047', bottom: '#b91c1c', accent: '#fef3c7', skin: '#d6a77a', hair: '#d6a77a' }],
  ['hanbok', { top: '#e9d5ff', bottom: '#4c1d95', accent: '#facc15', skin: '#8d5a3b', hair: '#1c1917' }],
  ['hanbok', { top: '#fecaca', bottom: '#991b1b', accent: '#fde047', skin: '#f9d7bf', hair: '#1c1917' }],
  ['robot', { top: '#d1fae5', bottom: '#99f6e4', accent: '#0f766e', skin: '#d1fae5', hair: '#134e4a' }],
];

export function pentecostView(calm: boolean): PentecostView {
  const g = new THREE.Group() as PentecostView;
  const SEATS = Array.from({ length: 8 }, (_, i) => round(RING, 3.6, Math.PI + (i / 8) * Math.PI * 2));

  const floor = new THREE.Group();
  SEATS.forEach((p, i) => {
    const c = mesh(new THREE.CylinderGeometry(0.85, 0.9, 0.16, 18), lambert(CLOTHS[i % CLOTHS.length]));
    stand(c, p);
    c.position.y += 0.08;
    floor.add(c);
  });
  /* four poles with a rope between them, and strips of cloth that show the wind */
  const poles = [0.25, 0.75, 1.25, 1.75].map((k) => round(RING, 6, k * Math.PI));
  const tops = poles.map(([x, z]) => new THREE.Vector3(x, heightAt(x, z) + 4.3, z));
  for (const [i, p] of poles.entries()) {
    const pole = mesh(new THREE.CylinderGeometry(0.11, 0.15, 4.6, 8), lambert('#8a5a35'));
    stand(pole, p);
    pole.position.y += 2.2;
    floor.add(pole);
    const [a, b] = [tops[i], tops[(i + 1) % 4]];
    const rope = mesh(new THREE.CylinderGeometry(0.035, 0.035, a.distanceTo(b), 5), lambert('#d6c7a1'), false);
    rope.position.copy(a).lerp(b, 0.5);
    rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
    floor.add(rope);
  }
  bake(floor);
  g.add(floor);
  const strips: THREE.Group[] = [];
  tops.forEach((a, i) => {
    const b = tops[(i + 1) % 4];
    for (let k = 1; k <= 5; k++) {
      const strip = new THREE.Group();
      strip.position.copy(a).lerp(b, k / 6);
      strip.rotation.order = 'YXZ';
      strip.rotation.y = Math.atan2(-(b.z - a.z), b.x - a.x);
      const c = CLOTHS[(i + k) % CLOTHS.length];
      strip.add(mesh(new THREE.PlaneGeometry(0.62, 1.15, 1, 3).translate(0, -0.6, 0), lambert(c, { side: THREE.DoubleSide, emissive: c, emissiveIntensity: 0.12 })));
      strips.push(strip);
      g.add(strip);
    }
  });

  /* the table in the middle, laid at the end */
  const table = new THREE.Group();
  const top = mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.14, 24), lambert('#8a4b25'));
  top.position.y = 0.72;
  const leg = mesh(new THREE.CylinderGeometry(0.35, 0.6, 0.7, 12), lambert('#6f3a1b'));
  leg.position.y = 0.36;
  table.add(top, leg);
  for (let i = 0; i < 7; i++) {
    const b = bread(0.24);
    const [x, z] = i ? round([0, 0], 0.85, i * 1.047) : [0, 0];
    b.position.set(x, 0.9, z);
    table.add(b);
  }
  bake(table);
  stand(table, RING);
  g.add(table);
  const warm = pool(RING[0], RING[1], 7, '#ffd08a');
  g.add(warm);

  /* the friends in the ring, the neighbours from far away, a flame for each of them */
  const people = new THREE.Group();
  const friends = SEATS.slice(1).map((p, i) => {
    const w = person(someone([1, 0, 4, 2, 5, 3, 1][i]));
    stand(w.o, p);
    w.o.position.y -= 0.22;
    face(w.o, RING);
    people.add(w.o);
    return w;
  });
  const far = FAR_FRIENDS.map((f, i) => {
    const c: Character = makeCharacter(...FROM_FAR[i]);
    c.scale.setScalar(1.2);
    people.add(c);
    return { w: person(c), at: f.at, glad: -1, met: false };
  });
  const flames = [...friends.map((w) => w.o), ...far.map((f) => f.w.o)].map((o) => {
    const f = flame();
    people.add(f);
    return { f, o, k: 0 };
  });
  /* what the wind carries */
  const LEAVES = calm ? 0 : 70;
  const leaves = new THREE.InstancedMesh(new THREE.CircleGeometry(0.13, 5), lambert('#ffffff', { side: THREE.DoubleSide, emissive: '#6b7280', emissiveIntensity: 0.3 }), Math.max(1, LEAVES));
  for (let i = 0; i < LEAVES; i++) leaves.setColorAt(i, new THREE.Color(['#bbf7d0', '#fef3c7', '#fbcfe8', '#ffffff'][i % 4]));
  leaves.frustumCulled = false;
  people.add(leaves);

  let stage: RingStage = 'wait';
  let since = 0;
  let wind = 0;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const one = new THREE.Vector3();
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s !== 'wait') return;
    for (const f of far) {
      stand(f.w.o, f.at);
      face(f.w.o, RING);
      f.met = false;
      f.glad = -1;
    }
    for (const f of flames) f.k = 0;
  };
  g.greet = (i) => {
    far[i].met = true;
    far[i].glad = 0;
  };
  g.mouth = (i) => far[i].w.o.position.clone().setY(far[i].w.o.position.y + (far[i].met ? 4.4 : 3.1));
  g.setActive(false);
  g.setStage('wait');

  g.update = (t, dt, me) => {
    since += dt;
    // A gust that comes all at once and dies down again; a breath of air stays.
    const gust = stage === 'wind' ? clamp(since / 0.7) * clamp((4.2 - since) / 1.6) : 0;
    wind = toward(wind, gust, dt * 2.5);
    strips.forEach((s, i) => {
      s.rotation.x = calm ? wind * 0.5 : 0.08 * Math.sin(t * 1.3 + i) + wind * (1.05 + 0.35 * Math.sin(t * 13 + i * 1.7));
    });
    table.visible = warm.visible = stage === 'table' || stage === 'end';
    warm.material.opacity = 0.42;
    if (!people.parent) return;

    leaves.visible = LEAVES > 0 && wind > 0.02;
    if (leaves.visible) {
      for (let i = 0; i < LEAVES; i++) {
        const a = dot(i, 1) * 6.3 + t * (3.4 + dot(i, 2) * 1.5);
        const r = 1.5 + dot(i, 3) * 6;
        const [x, z] = round(RING, r, a);
        v.set(x, heightAt(x, z) + 0.6 + dot(i, 4) * 4.5 + Math.sin(t * 3 + i) * 0.5, z);
        leaves.setMatrixAt(i, m.compose(v, q.setFromEuler(e.set(t * 4 + i, t * 3 + i * 2, 0)), one.setScalar(wind)));
      }
      leaves.instanceMatrix.needsUpdate = true;
    }

    friends.forEach((w, i) => w.move(t + i * 1.3, 0, stage === 'end' || (stage === 'wind' && since > 5 && since < 7.5 && i % 2) ? 1 : 0));
    far.forEach((f, i) => {
      if (f.glad >= 0) f.glad += dt;
      if (stage === 'table' || stage === 'end') {
        const seat = round(RING, 6.4, Math.atan2(f.at[1] - RING[1], f.at[0] - RING[0]));
        if (!goTo(f.w, seat, t, dt, 5)) return;
        face(f.w.o, RING);
        f.w.move(t + i, 0, stage === 'end' ? 1 : 0);
        return;
      }
      const near = Math.hypot(me[0] - f.at[0], me[1] - f.at[1]) < 7;
      face(f.w.o, near ? me : RING);
      f.w.move(t + i, 0, f.met && f.glad < 2.6 ? 1 : 0);
    });
    flames.forEach(({ f, o, k }, i) => {
      const own = i < friends.length;
      const lit = own ? stage !== 'wait' && since + (stage === 'wind' ? 0 : 99) > 2.4 + i * 0.22 : far[i - friends.length].met;
      const next = toward(k, lit ? 1 : 0, dt * 0.9);
      flames[i].k = next;
      f.position.set(o.position.x, o.position.y + OVER_HEAD * (o.scale.x / 1.2) + (1 - ease(next)) * 6, o.position.z);
      f.burn(Math.min(1, next * 2), t + i);
    });
  };
  return g;
}

/* ------------------------------------------------ 저절로 열린 문 */

export type YardStage = 'open' | 'shut' | 'sneak' | 'gate' | 'street' | 'door' | 'end';
export interface YardView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: YardStage): void;
  /** Who sleeps by the way: where the snoring is written. */
  sleeper(i: number): THREE.Vector3;
  /** Somebody turned over. */
  stir(): void;
  rap(n: number): void;
  /** Where the maid behind the door speaks. */
  maid(): THREE.Vector3;
  update(t: number, dt: number, now: { me: Point; loud: number }): void;
}

/** The sleepers: two by the cell, two near the gate. */
const SLEEPERS: Point[] = [
  [144.6, YARD.z - 5.2],
  [142.2, YARD.z + 5],
  [137.6, YARD.z - 5],
  [135.6, YARD.z + 5.2],
];
const WALL = 2.5;
const DOOR_Z = 685.3;

export function yardView(calm: boolean): YardView {
  const g = new THREE.Group() as YardView;
  const base = heightAt(YARD.x0 + 10, YARD.z);

  const stone = ['#b9b2a3', '#c9c2b2', '#a59d8d'].map((c) => lambert(c));
  const walls = new THREE.Group();
  /** The wall behind the cell sinks while it is told, or it would hide who is inside. */
  const back = new THREE.Group();
  back.position.y = base - 0.2;
  for (const b of YARD_BOXES) {
    const behind = b.x > YARD.x1 - 1;
    const cage = b.x === YARD.cell;
    if (cage) {
      // The front of the cell: wooden bars, so one can look out.
      for (let z = b.z - b.hz + 0.1; z <= b.z + b.hz; z += 0.62) {
        const bar = mesh(new THREE.BoxGeometry(0.2, 2.7, 0.2), lambert('#7c4a2d'));
        bar.position.set(b.x, base + 1.3, z);
        walls.add(bar);
      }
      for (const y of [0.35, 2.55]) {
        const rail = mesh(new THREE.BoxGeometry(0.26, 0.24, b.hz * 2), lambert('#6b3f26'));
        rail.position.set(b.x, base + y, b.z);
        walls.add(rail);
      }
      continue;
    }
    const long = b.hx > b.hz;
    const n = Math.max(1, Math.round((long ? b.hx : b.hz) * 1.1));
    for (let i = 0; i < n; i++)
      for (let row = 0; row < 2; row++) {
        const w = (2 * (long ? b.hx : b.hz)) / n;
        const s = mesh(new THREE.BoxGeometry(long ? w : b.hx * 2, WALL / 2, long ? b.hz * 2 : w), stone[(i + row * 2) % 3]);
        const at = -(long ? b.hx : b.hz) + w * (i + 0.5);
        s.position.set(b.x + (long ? at : 0), (behind ? 0 : base - 0.2) + WALL / 4 + (row * WALL) / 2, b.z + (long ? 0 : at));
        (behind ? back : walls).add(s);
      }
    const cap = mesh(new THREE.BoxGeometry(b.hx * 2 + 0.3, 0.22, b.hz * 2 + 0.3), lambert('#57534e'));
    cap.position.set(b.x, (behind ? 0 : base - 0.2) + WALL + 0.1, b.z);
    (behind ? back : walls).add(cap);
  }
  // The gate: two posts and a beam high enough to look through.
  for (const s of [-1, 1]) {
    const post = mesh(new THREE.BoxGeometry(0.9, 4.2, 0.9), lambert('#6b7280'));
    post.position.set(YARD.x0, base + 1.9, YARD.z + s * (YARD.open + 0.45));
    walls.add(post);
  }
  const beam = mesh(new THREE.BoxGeometry(1, 0.6, YARD.open * 2 + 2.6), lambert('#4b5563'));
  beam.position.set(YARD.x0, base + 4.2, YARD.z);
  // Straw in the cell.
  const straw = mesh(new THREE.CylinderGeometry(2, 2.2, 0.14, 16), lambert('#d8b45f'));
  straw.position.set(152.2, base + 0.05, YARD.z);
  walls.add(beam, straw);
  bake(walls);
  bake(back);
  g.add(walls, back);

  /* what opens: the iron gate, the barred door, the friends' door */
  const hinge = (x: number, z: number, y: number, leaf: THREE.Object3D) => {
    const h = new THREE.Group();
    h.position.set(x, y, z);
    h.add(leaf);
    return h;
  };
  const iron = [-1, 1].map((s) => {
    const leaf = new THREE.Group();
    const plate = mesh(new THREE.BoxGeometry(0.22, 3.5, YARD.open - 0.04), lambert('#475569'));
    plate.position.set(0, 1.75, (-s * YARD.open) / 2);
    leaf.add(plate);
    for (const y of [0.7, 1.75, 2.8]) {
      const band = mesh(new THREE.BoxGeometry(0.3, 0.16, YARD.open - 0.1), lambert('#1f2937'));
      band.position.set(0, y, (-s * YARD.open) / 2);
      leaf.add(band);
    }
    bake(leaf);
    const h = hinge(YARD.x0, YARD.z + s * YARD.open, base, leaf);
    g.add(h);
    return { h, s };
  });
  const cellDoor = new THREE.Group();
  for (let i = 0; i <= 6; i++) {
    const bar = mesh(new THREE.BoxGeometry(0.16, 2.5, 0.16), lambert('#8b5a35'));
    bar.position.set(0, 1.3, 0.1 + i * 0.62);
    cellDoor.add(bar);
  }
  for (const y of [0.4, 2.3]) {
    const rail = mesh(new THREE.BoxGeometry(0.2, 0.2, 3.9), lambert('#6b3f26'));
    rail.position.set(0, y, 1.95);
    cellDoor.add(rail);
  }
  bake(cellDoor);
  const cell = hinge(YARD.cell, YARD.z - YARD.open, base, cellDoor);
  g.add(cell);

  const torches = [-1, 1].map((s) => {
    const p: Point = [YARD.x0 + 1.2, YARD.z + s * (YARD.open + 1.4)];
    const stick = mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.6, 7), lambert('#6b4a32'));
    stand(stick, p);
    stick.position.y += 1.3;
    const fire = flame();
    fire.position.set(p[0], base + 2.55, p[1]);
    const halo = late(glow('#ffb55e', 7, 0.5));
    halo.position.set(p[0], base + 2.8, p[1]);
    g.add(stick, fire, halo);
    return fire;
  });
  const ground = late(pool(YARD.x0 + 3, YARD.z, 8, '#ffb866'));
  ground.material.opacity = 0.5;
  g.add(ground);

  /* only while it is told */
  const people = new THREE.Group();
  const sleepers = SLEEPERS.map((p, i) => {
    const c = makeCharacter('hanbok', { top: i % 2 ? '#334155' : '#1e3a5f', bottom: '#111827', accent: '#dc2626', skin: ['#f3d2b5', '#ffe4cf'][i % 2], hair: '#18181b' });
    c.scale.setScalar(1.2);
    const hat = new THREE.Group();
    const brim = mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.05, 20), lambert('#18181b'));
    const crown = mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.42, 14), lambert('#18181b'));
    crown.position.y = 0.2;
    const tuft = mesh(new THREE.SphereGeometry(0.12, 8, 6), lambert('#ef4444'));
    tuft.position.y = 0.46;
    hat.add(brim, crown, tuft);
    bake(hat);
    hat.position.y = 0.5;
    c.head.add(hat);
    stand(c, p);
    c.position.y -= 0.32;
    c.rotation.order = 'YXZ';
    face(c, [p[0] + (i % 2 ? -1 : 1), YARD.z]);
    people.add(c);
    return person(c);
  });
  const lamp = warmLight(1.1);
  people.add(lamp);
  const flash = sparks(calm ? 5 : 14);
  people.add(flash);

  /* two chains from the wall to the wrists; they drop */
  const LINKS = 9;
  const links = new THREE.InstancedMesh(new THREE.TorusGeometry(0.14, 0.045, 6, 12), lambert('#94a3b8'), LINKS * 2);
  links.castShadow = true;
  links.frustumCulled = false;
  people.add(links);

  const door = [-1, 1].map((s) => {
    const leaf = mesh(new THREE.BoxGeometry(1.92, 2.3, 0.14), lambert('#9b6b43'));
    leaf.position.set(-s * 0.97, 1.15, 0);
    const h = hinge(FRIENDS_DOOR[0] + s * 1.95, DOOR_Z, heightAt(FRIENDS_DOOR[0], DOOR_Z), leaf);
    people.add(h);
    return { h, s };
  });
  const window = late(glow('#ffc36b', 8, 0.65));
  window.position.set(FRIENDS_DOOR[0], heightAt(FRIENDS_DOOR[0], DOOR_Z) + 2.6, DOOR_Z + 2.4);
  people.add(window);
  const girl = person(someone(1, 1));
  people.add(girl.o);
  const crowd = ([[1.4, 1.1, 0], [-1.8, 1.4, 2], [2.8, 2.6, 5], [-3, 2.9, 4]] as const).map(([dx, dz, look]) => {
    const w = person(someone(look));
    people.add(w.o);
    return { w, to: [FRIENDS_DOOR[0] + dx * 1.5, DOOR_Z - 0.6 - dz] as Point };
  });
  const inside = (i: number): Point => [FRIENDS_DOOR[0] + (i - 1.5) * 0.9, DOOR_Z + 1.4 + (i % 2) * 0.6];

  let stage: YardStage = 'open';
  let since = 0;
  let gate = 1;
  let bars = 1;
  let home = 0;
  let fallen = 1;
  let stirred = 99;
  let raps = 0;
  let glowing = 0;
  const lampAt = new THREE.Vector3();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const size = new THREE.Vector3(1, 1, 1);
  const v = new THREE.Vector3();
  const swing = () => {
    for (const { h, s } of iron) h.rotation.y = s * 1.75 * ease(gate);
    cell.rotation.y = -1.5 * ease(bars);
    for (const { h, s } of door) h.rotation.y = s * 1.5 * ease(home);
  };
  const chains = () => {
    for (let i = 0; i < LINKS * 2; i++) {
      const s = i < LINKS ? -1 : 1;
      const k = (i % LINKS) / (LINKS - 1);
      const y = 0.75 + k * 0.45 - Math.sin(k * Math.PI) * 0.4;
      v.set(155.4 - k * 2.9, base + 0.08 + y * (1 - ease(fallen)), YARD.z + s * (1.4 - k * 0.7) + (fallen > 0 ? (dot(i, 1) - 0.5) * 0.3 * fallen : 0));
      links.setMatrixAt(i, m.compose(v, q.setFromEuler(e.set(i % 2 ? Math.PI / 2 : 0, Math.PI / 2, 0).set(fallen > 0.9 ? Math.PI / 2 : i % 2 ? 1.57 : 0, 0.3 * s, 0)), size));
    }
    links.instanceMatrix.needsUpdate = true;
  };
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'open') {
      gate = bars = 1;
      raps = 0;
    }
    if (s === 'shut') {
      gate = bars = home = fallen = raps = glowing = 0;
      stirred = 99;
      lampAt.set(149.6, base, YARD.z + 0.8);
      stand(girl.o, inside(1));
      crowd.forEach((c, i) => stand(c.w.o, inside(i)));
      chains();
    }
    back.scale.y = s === 'open' || s === 'end' ? 1 : 0.3;
    if (s === 'street') flash.burst(lampAt.clone().setY(lampAt.y + 0.8));
    swing();
  };
  g.sleeper = (i) => sleepers[i].o.position.clone().setY(sleepers[i].o.position.y + 3.6);
  g.stir = () => (stirred = 0);
  g.rap = (n) => (raps = n);
  g.maid = () => new THREE.Vector3(FRIENDS_DOOR[0], heightAt(FRIENDS_DOOR[0], DOOR_Z) + 3.3, DOOR_Z);
  g.setActive(false);
  g.setStage('open');

  g.update = (t, dt, { me, loud }) => {
    since += dt;
    stirred += dt;
    torches.forEach((f, i) => f.burn(1.25, calm ? 0 : t + i * 2));
    const told = stage !== 'open' && stage !== 'end';
    const wantGate = stage === 'shut' || stage === 'sneak' ? 0 : 1;
    const wantBars = stage === 'shut' || (stage === 'sneak' && since < 1) ? 0 : 1;
    const wantHome = stage === 'end' ? 1 : 0;
    if (gate !== wantGate || bars !== wantBars || home !== wantHome) {
      gate = toward(gate, wantGate, dt / 1.5);
      bars = toward(bars, wantBars, dt / 1.2);
      home = toward(home, wantHome, dt / 0.6);
      swing();
    }
    if (!people.parent) return;
    if (stage !== 'shut' && fallen < 1) {
      fallen = Math.min(1, fallen + dt / 0.45);
      chains();
    }
    // Asleep: rising and sinking with every snore; awake for a moment when a step was heard.
    sleepers.forEach((w, i) => {
      const up = stirred < 1.6 ? Math.sin((stirred / 1.6) * Math.PI) : 0;
      w.o.rotation.x = 0.36 - 0.05 * loud * Math.sin(t * 2.6 + i) - 0.4 * up;
      w.move(t * 0.3, 0);
    });

    // The light: it fills the cell, walks a little ahead, and is gone at the corner of the street.
    let want = stage === 'shut' ? clamp((since - 0.8) / 1.4) : stage === 'sneak' || stage === 'gate' ? 1 : 0;
    if (stage === 'sneak' || stage === 'gate') {
      const ahead: Point = stage === 'sneak' ? [Math.max(YARD.x0 + 1.6, me[0] - 3.8), YARD.z + 0.9] : [Math.max(STREET[0] - 1, me[0] - 5), YARD.z + ((STREET[1] - YARD.z) * clamp((YARD.x0 - me[0] + 5) / 19)) + 0.9];
      lampAt.lerp(v.set(ahead[0], heightAt(...ahead), ahead[1]), 1 - Math.exp(-dt * 2.6));
      if (stirred < 1.6) want = 1.6;
    }
    glowing = toward(glowing, want, dt * (stage === 'street' ? 1.3 : 1.1));
    lamp.position.copy(lampAt);
    if (!calm) lamp.position.y += Math.sin(t * 1.8) * 0.08;
    lamp.shine(told ? glowing : 0, t);
    flash.step(dt);

    // Behind the door: she hears the voice, runs in to tell them and forgets to open.
    if (stage === 'end') {
      if (since > 0.5) {
        crowd.forEach(({ w, to }, i) => {
          if (goTo(w, to, t, dt, 6)) {
            face(w.o, me);
            w.move(t + i, 0, i % 2 ? 2 : 1);
          }
        });
        if (goTo(girl, [FRIENDS_DOOR[0] - 0.9, DOOR_Z - 1.1], t, dt, 6)) {
          face(girl.o, me);
          girl.move(t, 0, 1);
        }
      }
      return;
    }
    const to: Point = raps === 0 ? inside(1) : raps === 1 ? [FRIENDS_DOOR[0] + 0.3, DOOR_Z + 0.9] : [FRIENDS_DOOR[0] - 0.6, DOOR_Z + 2.4];
    if (goTo(girl, to, t, dt, 5)) girl.move(t, 0, raps > 1 ? 2 : 0);
    crowd.forEach(({ w }, i) => {
      if (raps > 1) face(w.o, [girl.o.position.x, girl.o.position.z]);
      w.move(t + i, 0);
    });
  };
  return g;
}

/* ------------------------------------------------ 새 하늘과 새 땅 */

export type CityStage = 'none' | 'gates' | 'open' | 'river' | 'day' | 'end';
export interface CityView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: CityStage): void;
  pass(i: number): void;
  leaf(i: number): void;
  update(t: number, dt: number, me: Point): void;
}

/** Water that runs: pale lines on blue, repeated along the river. */
function waterTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 64;
  const x = c.getContext('2d')!;
  x.fillStyle = '#5ec8ee';
  x.fillRect(0, 0, 128, 64);
  x.strokeStyle = 'rgba(255,255,255,0.75)';
  x.lineWidth = 3;
  x.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const [px, py, w] = [dot(i, 1) * 110, 6 + i * 6.4, 12 + dot(i, 2) * 22];
    x.beginPath();
    x.moveTo(px, py);
    x.quadraticCurveTo(px + w / 2, py - 4, px + w, py);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A tree with twelve kinds of fruit. */
function lifeTree(seed: number): THREE.Group {
  const g = new THREE.Group();
  const trunk = mesh(new THREE.CylinderGeometry(0.26, 0.42, 2.6, 8), lambert('#8b5e3c'));
  trunk.position.y = 1.2;
  g.add(trunk);
  const crowns = [[0, 3.6, 0, 1.55], [1.15, 3.1, 0.4, 1.05], [-1.1, 3.2, -0.3, 1.1], [0.2, 3, -1.1, 1], [-0.2, 3, 1.1, 1]];
  crowns.forEach(([x, y, z, r], i) => {
    const b = mesh(new THREE.IcosahedronGeometry(r, 1), lambert(i % 2 ? '#4ade80' : '#34b871', { flatShading: true }));
    b.position.set(x, y, z);
    g.add(b);
  });
  GEMS.forEach((c, i) => {
    const a = (i / 12) * Math.PI * 2 + seed;
    const f = mesh(new THREE.SphereGeometry(0.2, 10, 8), lambert(c, { emissive: c, emissiveIntensity: 0.5 }), false);
    f.position.set(Math.cos(a) * 1.75, 2.55 + dot(i + seed * 7, 3) * 1.6, Math.sin(a) * 1.65);
    g.add(f);
  });
  return bake(g);
}

export function cityView(calm: boolean): CityView {
  const g = new THREE.Group() as CityView;
  const y0 = heightAt(0, 0);

  /* the river from the fountain, a pool at its end, a tree on either side; these stay */
  const along: Point = [Math.cos(RIVER.turn), Math.sin(RIVER.turn)];
  const across: Point = [-along[1], along[0]];
  const by = (s: number, side: number): Point => [along[0] * s + across[0] * side, along[1] * s + across[1] * side];
  const flow = waterTexture();
  flow.repeat.set(3, 1);
  const N = 14;
  const strip = new THREE.PlaneGeometry(1, 1, N, 1).rotateX(-Math.PI / 2);
  const river = new THREE.Mesh(strip, new THREE.MeshLambertMaterial({ map: flow, emissive: '#1d6f93', emissiveIntensity: 0.45, transparent: true, opacity: 0.92, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 }));
  river.frustumCulled = false;
  const end = by(RIVER.to, 0);
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1.5, 28).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#5ec8ee', emissive: '#1d6f93', emissiveIntensity: 0.5, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -7 }));
  stand(lake, end);
  lake.position.y += 0.16;
  const trees = [-1, 1].map((s, i) => {
    const t = lifeTree(i * 0.5);
    stand(t, by(RIVER.to + 0.4, s * 3.7));
    return t;
  });
  g.add(river, lake, ...trees);
  let ran = 0;
  const drawRiver = () => {
    const p = strip.attributes.position;
    const reach = RIVER.from + (RIVER.to - RIVER.from) * ease(clamp(ran * 1.5));
    for (let i = 0; i < p.count; i++) {
      const s = RIVER.from + (reach - RIVER.from) * ((i % (N + 1)) / N);
      const [x, z] = by(s, (i > N ? 1 : -1) * RIVER.half);
      p.setXYZ(i, x, heightAt(x, z) + 0.17, z);
    }
    p.needsUpdate = true;
    river.visible = ran > 0;
    lake.visible = ran > 0.6;
    lake.scale.setScalar(ease(clamp(ran * 2.5 - 1.5)) || 0.001);
    trees.forEach((t, i) => {
      const k = ease(clamp(ran * 1.8 - 0.7 - i * 0.1));
      t.visible = k > 0;
      t.scale.setScalar(k * 1.05 || 0.001);
    });
  };

  /* the city: twelve gates, a low wall of light with towers between them */
  const city = new THREE.Group();
  const frame = lambert('#fff7e0', { emissive: '#b98a35', emissiveIntensity: 0.55 });
  const gates = CITY_GATES.map(([x, z], i) => {
    const o = new THREE.Group();
    const arch = new THREE.Group();
    for (const s of [-1, 1]) {
      const post = mesh(new THREE.CylinderGeometry(0.2, 0.26, 3, 10), frame);
      post.position.set(s * 1.9, 1.5, 0);
      arch.add(post);
    }
    arch.add(mesh(new THREE.TorusGeometry(1.9, 0.2, 8, 20, Math.PI).translate(0, 3, 0), frame));
    bake(arch, { key: 'city-gate' });
    const gem = lambert(GEMS[i], { emissive: GEMS[i], emissiveIntensity: 0.2 });
    const band = mesh(new THREE.TorusGeometry(1.62, 0.11, 8, 20, Math.PI).translate(0, 3, 0), gem, false);
    const pearl = mesh(new THREE.SphereGeometry(0.36, 14, 10), lambert('#ffffff', { emissive: '#cbd5e1', emissiveIntensity: 0.5 }), false);
    pearl.position.y = 5.25;
    const halo = glow(GEMS[i], 4.2, 0);
    halo.position.y = 5.25;
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.2).translate(0, 2.1, 0), new THREE.MeshBasicMaterial({ map: soft, color: GEMS[i], transparent: true, opacity: 0.4, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
    o.add(arch, band, pearl, late(halo), late(veil));
    o.position.set(x, heightAt(x, z), z);
    o.rotation.y = Math.PI / 2 - Math.atan2(z, x);
    city.add(o);
    return { o, y: heightAt(x, z), gem, halo, veil, lit: 0, passed: false };
  });
  const gold = new THREE.MeshBasicMaterial({ color: '#ffd66b', transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
  const wall = new THREE.Group();
  CITY_GATES.forEach((_, i) => {
    const mid = ((i + 1) / CITY_GATES.length) * Math.PI * 2;
    const half = Math.PI / CITY_GATES.length - 2.1 / GATE_RING;
    // CylinderGeometry counts its angle from +z toward +x.
    wall.add(new THREE.Mesh(new THREE.CylinderGeometry(GATE_RING, GATE_RING, 2.2, 8, 1, true, Math.PI / 2 - mid - half, half * 2).translate(0, 1.1, 0), gold));
    const h = 5 + dot(i, 5) * 4;
    const [x, z] = round([0, 0], GATE_RING + 1.6, mid);
    wall.add(new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.9, h, 8, 1, true).translate(x, h / 2, z), gold));
    wall.add(new THREE.Mesh(new THREE.ConeGeometry(1.05, 2.2, 8, 1, true).translate(x, h + 1.1, z), gold));
  });
  bake(wall);
  wall.position.y = y0 - 0.1;
  city.add(late(wall));
  const crown = glow('#fff2c4', 1, 0);
  crown.position.set(0, y0 + 8, 0);
  city.add(late(crown));

  /* three who are sad, and everyone met on the way */
  const sad = SAD.map((p, i) => {
    const w = person(someone([0, 2, 1][i]));
    stand(w.o, p);
    w.o.rotation.order = 'YXZ';
    const tear = glow('#7dd3fc', 0.8, 0.9);
    city.add(w.o, tear);
    return { w, at: p, tear, well: -1 };
  });
  const guests: { w: Walker; from: Point; to: Point }[] = [];
  const come = (w: Walker, i: number, r: number) => {
    const a = (i / 11) * Math.PI * 2 + 0.3;
    guests.push({ w, from: round([0, 0], 27, a), to: round([0, 0], r, a) });
    city.add(w.o);
  };
  [5, 3, 0, 4, 1, 2, 3, 5].forEach((look, i) => come(person(someone(look, i % 3 === 2 ? 1 : 1.2)), i, 14.6 - (i % 2) * 1.4));
  (['sheep', 'donkey', 'camel'] as const).forEach((kind, i) => {
    const a = animal(kind);
    come({ o: a, move: (t, speed) => a.animate(t, speed / 4) }, 8 + i, 15.4);
  });
  const joy = sparks(calm ? 6 : 18);
  city.add(joy);

  let stage: CityStage = 'none';
  let since = 0;
  let down = 0;
  let walls = 0;
  let shine = 0;
  g.setActive = (on) => {
    if (on) g.add(city);
    else city.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'gates') {
      down = calm ? 1 : 0;
      walls = shine = 0;
      for (const x of gates) {
        x.lit = 0;
        x.passed = false;
      }
      for (const x of sad) x.well = -1;
      for (const x of guests) stand(x.w.o, x.from);
    }
    if (s === 'none' || s === 'gates' || s === 'end') {
      ran = s === 'end' ? 1 : 0;
      drawRiver();
    }
  };
  g.pass = (i) => (gates[i].passed = true);
  g.leaf = (i) => {
    sad[i].well = 0;
    joy.burst(sad[i].w.o.position.clone().setY(sad[i].w.o.position.y + 1.2));
  };
  g.setActive(false);
  g.setStage('none');

  g.update = (t, dt, me) => {
    since += dt;
    if ((stage === 'river' || stage === 'day') && ran < 1) {
      ran = Math.min(1, ran + dt / 2.8);
      drawRiver();
    }
    if (river.visible && !calm) flow.offset.x = -t * 0.35;
    if (!city.parent) return;
    down = Math.min(1, down + dt / 2.6);
    const drop = (1 - ease(down)) ** 2 * 34;
    for (const x of gates) {
      x.lit = toward(x.lit, x.passed ? 1 : 0, dt * 3);
      x.o.position.y = x.y + drop;
      x.gem.emissiveIntensity = 0.2 + x.lit * (1.1 - shine * 0.8);
      x.halo.material.opacity = (0.15 + x.lit * 0.75) * (1 - shine * 0.6);
      x.veil.material.opacity = (1 - x.lit) * (0.34 + (calm ? 0 : Math.sin(t * 2.4) * 0.08));
      x.veil.visible = x.lit < 0.99;
    }
    walls = toward(walls, stage === 'gates' ? 0 : 1, dt / 1.8);
    wall.visible = walls > 0.01;
    wall.scale.y = ease(walls) || 0.001;
    shine = toward(shine, stage === 'day' ? 1 : stage === 'gates' ? 0 : 0.35, dt / 2.2);
    // Gold by night; by day only a hint of it, or it would hide the crowd and burn out.
    gold.opacity = walls * Math.min(0.34, 0.45 - shine * 0.35);
    frame.emissiveIntensity = 0.65 - shine * 0.6;
    crown.visible = shine > 0.01;
    crown.material.opacity = 0.4 * shine;
    crown.scale.setScalar(10 + shine * 10);

    sad.forEach((s, i) => {
      if (s.well >= 0) s.well += dt;
      const bent = s.well < 0 ? 1 : clamp(1 - s.well);
      s.w.o.rotation.x = 0.3 * bent;
      face(s.w.o, stage === 'gates' ? [0, 0] : me);
      s.w.move(t * (bent > 0.5 ? 0.5 : 1) + i, 0, s.well >= 0 ? (s.well < 2 || stage === 'day' ? 1 : 0) : 0);
      // A tear that falls, until it is wiped away.
      const k = (t * 0.6 + i * 0.4) % 1;
      s.tear.visible = s.well < 0;
      s.tear.position.set(s.w.o.position.x + Math.sin(s.w.o.rotation.y) * 0.9, s.w.o.position.y + 1.9 - (calm ? 0.2 : k * 0.9), s.w.o.position.z + Math.cos(s.w.o.rotation.y) * 0.9);
      s.tear.material.opacity = calm ? 0.8 : 0.9 * (1 - k * k);
    });
    joy.step(dt);
    guests.forEach(({ w, to }, i) => {
      w.o.visible = stage === 'day';
      if (stage !== 'day' || since < i * 0.12) return;
      if (goTo(w, to, t, dt, 7)) {
        face(w.o, [0, 0]);
        w.move(t + i * 0.4, 0, i % 3 ? 1 : 2);
      }
    });
  };
  return g;
}
