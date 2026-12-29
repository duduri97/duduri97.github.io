/**
 * "느헤미야의 성벽": a broken wall with a gate at the west end of the campus. Four gaps are
 * filled with stones that have to be turned the right way, two watch fires are lit and the gate is
 * hung. Procedural meshes only, like the other scenes.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { heightAt } from './island';
import { glow } from './story-extra';
import { dot, face, goTo, person, someone, stand, type Walker } from './story-star';
import { ease, lambert, mesh } from './story-view';
import { RAMPART, WALL_GAPS, WATCH_FIRES } from './story';
import { GAP_STONES, gapCells } from './story-play';

type Point = [number, number];
export interface WallView extends THREE.Group {
  setActive(on: boolean): void;
  reset(done: boolean): void;
  /** The neighbours come running to their part of the wall. */
  gather(): void;
  /** The gap being worked on, or null; its stone shows in front of it. */
  aim(gap: number | null): void;
  /** Quarter turns the stone has made. */
  turn(gap: number, turns: number): void;
  /** The stone fits: it slides into the wall. */
  fill(gap: number): void;
  /** People outside who laugh at the work; they leave when the watch stands. */
  setMockers(on: boolean): void;
  light(fire: number): void;
  hang(door: number): void;
  cheer(): void;
  update(t: number, dt: number, me: Point): void;
}

/** Size of one block, and how many are stacked. */
const C = 0.8;
const ROWS = 4;
const X = RAMPART.x;
const THICK = 0.95;
const HELPERS = 8;
/** Bottom of the wall at a gap: level for its columns. */
const baseAt = (z: number) => heightAt(X, z) - 0.1;
/** Seen from the plaza, facing west: the first column is on the left, which is the south. */
const cellZ = (z: number, col: number) => z - (col - 1) * C;
const cellY = (z: number, row: number) => baseAt(z) + (2 - row) * C + C / 2;
const inGate = (z: number) => Math.abs(z - RAMPART.gate) < RAMPART.open + 0.5;

interface Block {
  y: number;
  z: number;
  /** Fallen: only there once the wall is whole again. */
  fallen: boolean;
}
function blocks(): Block[] {
  const out: Block[] = [];
  for (let z = RAMPART.z0 + C / 2; z < RAMPART.z1; z += C) {
    if (inGate(z) || WALL_GAPS.some(([, gz]) => Math.abs(z - gz) < 2.9 * C)) continue;
    const luck = dot(Math.round(z / C), 1);
    for (let r = 0; r < ROWS; r++) out.push({ y: baseAt(z) + r * C + C / 2, z, fallen: r === 3 ? luck < 0.62 : r === 2 && luck < 0.22 });
  }
  WALL_GAPS.forEach(([, gz], n) => {
    const hole = gapCells(GAP_STONES[n]);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) if (hole[r][c] === '.') out.push({ y: cellY(gz, r), z: cellZ(gz, c), fallen: false });
    // The columns either side of the frame, and the top row over it.
    for (const s of [-2, 2]) for (let r = 0; r < ROWS; r++) out.push({ y: baseAt(gz) + r * C + C / 2, z: gz + s * C, fallen: r === 3 });
    for (let c = 0; c < 3; c++) out.push({ y: baseAt(gz) + 3 * C + C / 2, z: cellZ(gz, c), fallen: true });
  });
  // Drawn in this order, so hiding the fallen ones is only a smaller count.
  return out.sort((a, b) => Number(a.fallen) - Number(b.fallen));
}

function rubble(): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < 26; i++) {
    const z = RAMPART.z0 + 2 + dot(i, 5) * (RAMPART.z1 - RAMPART.z0 - 4);
    if (inGate(z)) continue;
    const s = 0.28 + dot(i, 6) * 0.35;
    const x = X + (dot(i, 7) < 0.5 ? -1 : 1) * (0.9 + dot(i, 8) * 0.7);
    const b = mesh(new THREE.BoxGeometry(s, s * 0.8, s), lambert(i % 2 ? '#a89d8b' : '#93897a'));
    b.position.set(x, heightAt(x, z) + s * 0.3, z);
    b.rotation.set(dot(i, 9), dot(i, 10) * 3, dot(i, 11) * 0.5);
    g.add(b);
  }
  return bake(g);
}

/** Two red posts, a green beam and a tiled cap. */
function gateFrame(): THREE.Group {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    const p = mesh(new THREE.BoxGeometry(0.9, 4.4, 0.8), lambert('#b4432f'));
    p.position.set(0, 2.2, s * (RAMPART.open + 0.1));
    g.add(p);
  }
  const long = RAMPART.open * 2 + 1.8;
  const beam = mesh(new THREE.BoxGeometry(1, 0.5, long), lambert('#2f6b5e'));
  beam.position.y = 4.5;
  const cap = mesh(new THREE.CylinderGeometry(1.25, 1.25, long + 1.2, 3, 1).rotateZ(Math.PI / 6).rotateX(Math.PI / 2), lambert('#3f454d'));
  cap.scale.y = 0.7;
  cap.position.y = 5.15;
  g.add(beam, cap);
  bake(g);
  g.position.set(X, baseAt(RAMPART.gate), RAMPART.gate);
  return g;
}

function doorLeaf(s: number): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const plank = mesh(new THREE.BoxGeometry(0.18, 3.6, 0.66), lambert(i % 2 ? '#8b5e34' : '#7a5230'));
    plank.position.set(0, 1.9, -s * (0.36 + i * 0.7));
    g.add(plank);
  }
  for (const y of [0.9, 2.9]) {
    const band = mesh(new THREE.BoxGeometry(0.26, 0.2, 2.75), lambert('#3f3f46'));
    band.position.set(0, y, -s * 1.4);
    g.add(band);
  }
  return bake(g);
}

export function wallView(): WallView {
  const g = new THREE.Group() as WallView;

  const list = blocks();
  const standing = list.filter((b) => !b.fallen).length;
  const wall = new THREE.InstancedMesh(new THREE.BoxGeometry(THICK, C * 0.97, C * 0.97), lambert('#ffffff'), list.length);
  wall.castShadow = wall.receiveShadow = true;
  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const one = new THREE.Vector3(1, 1, 1);
  const shade = new THREE.Color();
  list.forEach((b, i) => {
    turn.setFromEuler(new THREE.Euler((dot(i, 2) - 0.5) * 0.05, (dot(i, 3) - 0.5) * 0.1, 0));
    wall.setMatrixAt(i, matrix.compose(new THREE.Vector3(X, b.y, b.z), turn, one));
    wall.setColorAt(i, shade.set(['#b9ae9b', '#a89d8b', '#c4baa7', '#9d9384'][Math.floor(dot(i, 4) * 4)]));
  });
  const heap = rubble();
  g.add(wall, heap, gateFrame());

  const doors = [-1, 1].map((s) => {
    const hinge = doorLeaf(s);
    hinge.position.set(X, baseAt(RAMPART.gate) + 0.05, RAMPART.gate + s * (RAMPART.open - 0.3));
    g.add(hinge);
    return { hinge, s, up: 0, want: 0 };
  });

  /* the four stones */
  const stones = GAP_STONES.map((s, n) => {
    const [, z] = WALL_GAPS[n];
    const o = new THREE.Group();
    s.cells.forEach((line, r) =>
      [...line].forEach((ch, c) => {
        if (ch !== 'x') return;
        const b = mesh(new THREE.BoxGeometry(THICK * 0.95, C * 0.98, C * 0.98), lambert('#e8d5a8', { emissive: '#8a6420', emissiveIntensity: 0.35 }));
        b.position.set(0, (1 - r) * C, (1 - c) * C);
        o.add(b);
      }),
    );
    bake(o);
    // A warm sheet behind the hole, so its shape can be read against the grass.
    const sheet = new THREE.Mesh(
      new THREE.PlaneGeometry(C * 3, C * 3).rotateY(Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#fbbf24', transparent: true, opacity: 0, depthWrite: false }),
    );
    sheet.position.set(X - 0.3, cellY(z, 1), z);
    g.add(o, sheet);
    return { o, sheet, z, turns: 0, angle: 0, filled: false, slide: 0, shown: 0 };
  });

  /* watch fires */
  const fires = WATCH_FIRES.map((p) => {
    const o = new THREE.Group();
    const pole = mesh(new THREE.CylinderGeometry(0.07, 0.1, 1.9, 7), lambert('#5b3b22'));
    pole.position.y = 0.95;
    const bowl = mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.3, 10), lambert('#3f3f46'));
    bowl.position.y = 1.95;
    const flame = mesh(new THREE.ConeGeometry(0.24, 0.8, 8), lambert('#fde68a', { emissive: '#f97316', emissiveIntensity: 1.3 }), false);
    flame.position.y = 2.45;
    const halo = glow('#ff9a4a', 4.6, 0.75);
    halo.position.y = 2.5;
    halo.renderOrder = 2;
    o.add(pole, bowl, flame, halo);
    stand(o, [p[0] - 1.6, p[1]]);
    g.add(o);
    return { flame, halo, on: false };
  });

  /* people: two at every gap, two lookouts, two who laugh from outside */
  const people = new THREE.Group();
  // On the side away from the gate, so the stone can be seen from there.
  const helpers = Array.from({ length: HELPERS }, (_, i) => {
    const c = someone([0, 5, 1, 3, 2, 4, 5, 0][i], i % 2 ? 1.05 : 1.2);
    people.add(c);
    const [gx, gz] = WALL_GAPS[Math.floor(i / 2)];
    return { ...person(c), from: [X + 25 - (i % 3) * 2, RAMPART.gate - 5 + i * 1.3] as Point, to: [gx - 0.7 + (i % 2) * 1.5, gz + (i < 4 ? -1 : 1) * (i % 2 ? 3.3 : 2.3)] as Point };
  });
  const guards = WATCH_FIRES.map((_, i) => {
    const c = someone([2, 1][i], 1.25);
    // A little flag on a pole: lookouts, not fighters.
    const pole = mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.3, 6), lambert('#6b4a32'));
    pole.position.set(0.6, 1.05, 0.15);
    const flag = mesh(new THREE.BoxGeometry(0.03, 0.36, 0.6), lambert('#fbbf24'));
    flag.position.set(0.6, 1.95, 0.45);
    c.add(pole, flag);
    people.add(c);
    return { ...person(c), at: [X - 2.2, RAMPART.gate + (i ? 1 : -1) * 4.6] as Point };
  });
  const mockers = [0, 1].map((i) => {
    const c = someone([4, 3][i], 1.2);
    people.add(c);
    return { ...person(c), at: [X - 6, RAMPART.gate - 1.6 + i * 3] as Point, off: [X - 20, RAMPART.gate - 3 + i * 5] as Point };
  });

  let telling = false;
  let called = false;
  let mock = false;
  let watch = 0;
  let happy = false;
  let focus: number | null = null;

  const setWhole = (all: boolean) => {
    wall.count = all ? list.length : standing;
    heap.visible = !all;
  };
  g.setActive = (on) => {
    telling = on;
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.reset = (done) => {
    called = mock = happy = false;
    watch = 0;
    focus = null;
    setWhole(done);
    stones.forEach((s, n) => {
      s.filled = done;
      s.slide = s.shown = done ? 1 : 0;
      s.turns = s.angle = done ? GAP_STONES[n].need : 0;
    });
    fires.forEach((f) => (f.on = done));
    doors.forEach((d) => (d.up = d.want = done ? 1 : 0));
    helpers.forEach((h) => stand(h.o, h.from));
    guards.forEach((h) => stand(h.o, [X + 12, RAMPART.gate]));
    mockers.forEach((h) => stand(h.o, h.off));
  };
  g.gather = () => (called = true);
  g.aim = (n) => (focus = n);
  g.turn = (n, turns) => (stones[n].turns = turns);
  g.fill = (n) => (stones[n].filled = true);
  g.setMockers = (on) => (mock = on);
  g.light = (i) => {
    fires[i].on = true;
    watch = Math.max(watch, i + 1);
  };
  g.hang = (i) => (doors[i].want = 1);
  g.cheer = () => {
    happy = true;
    setWhole(true);
  };
  g.setActive(false);
  g.reset(false);

  /** Busy at the wall: turned to it, an arm up now and then; dancing once it stands. */
  const work = (h: Walker & { to: Point }, i: number, t: number, dt: number, me: Point) => {
    if (!goTo(h, h.to, t + i, dt, 8)) return;
    face(h.o, happy ? me : [X, h.to[1]]);
    h.move(t + i * 0.4, 0, happy ? 2 : Math.sin(t * 0.9 + i * 1.9) > 0.5 ? 1 : 0);
  };

  g.update = (t, dt, me) => {
    const to = (from: number, goal: number, speed: number) => from + Math.max(-speed * dt, Math.min(speed * dt, goal - from));
    stones.forEach((s, n) => {
      const active = telling && focus === n && !s.filled;
      s.shown = to(s.shown, active || s.filled ? 1 : 0, 4);
      s.angle = to(s.angle, s.turns, 5);
      // It turns first, then slides in.
      if (s.filled && Math.abs(s.angle - s.turns) < 0.02) s.slide = to(s.slide, 1, 2.6);
      const out = 1 - ease(s.slide);
      s.o.visible = s.shown > 0.01;
      s.o.position.set(X + 1.75 * out, cellY(s.z, 1) + out * (0.25 + Math.sin(t * 2.2) * 0.06), s.z);
      s.o.rotation.x = (-s.angle * Math.PI) / 2;
      s.o.scale.setScalar(Math.max(0.01, ease(s.shown)) * (0.92 + 0.08 * s.slide));
      s.sheet.material.opacity = to(s.sheet.material.opacity, active ? 0.75 : 0, 3);
      s.sheet.visible = s.sheet.material.opacity > 0.01;
    });
    fires.forEach((f, i) => {
      f.flame.visible = f.halo.visible = f.on;
      f.flame.scale.y = 1 + Math.sin(t * 9 + i * 2) * 0.12;
      f.halo.material.opacity = 0.62 + Math.sin(t * 7 + i) * 0.08;
    });
    doors.forEach((d) => {
      d.up = to(d.up, d.want, 0.9);
      d.hinge.visible = d.up > 0.01;
      d.hinge.scale.y = Math.max(0.01, ease(Math.min(1, d.up * 2)));
      // Hung closed, then swung open: the way through stays free.
      d.hinge.rotation.y = -d.s * ease(Math.max(0, d.up * 2 - 1)) * Math.PI * 0.5;
    });
    if (!telling) return;
    helpers.forEach((h, i) => (called ? work(h, i, t, dt, me) : h.move(t + i, 0)));
    guards.forEach((h, i) => {
      h.o.visible = watch > i;
      if (!h.o.visible) return;
      // Out through the gate first, then to the place beside it.
      const out = h.o.position.x < X - 1.8;
      if (!goTo(h, out ? h.at : [X - 2.2, RAMPART.gate], t + i, dt, 7) || !out) return;
      face(h.o, [X - 20, h.at[1]]);
      h.move(t + i, 0, happy ? 1 : 0);
    });
    mockers.forEach((h, i) => {
      const there = goTo(h, mock ? h.at : h.off, t + i, dt, 6);
      h.o.visible = mock || !there;
      if (!there) return;
      face(h.o, me);
      h.move(t * 1.3 + i, 0, 1);
    });
  };
  return g;
}
