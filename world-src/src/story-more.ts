/**
 * Scenes for the three later extra stories: four kinds of ground with seed growing (or not), the
 * tower with its swinging crane, and the storehouse with sacks, fields, a scale and a bell.
 * Procedural meshes only, like the other scenes.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { heightAt } from './island';
import { VILLAGER_PALETTES, makeCharacter, type Character } from './characters';
import { ease, lambert, mesh } from './story-view';
import {
  BABEL, BABEL_FLOORS, BROTHERS, GOOD_SOIL, GRAIN_SCALE, GROUPS, SHEAVES, SOILS, SOIL_REACH, STOREHOUSE, YEAR_BELL, type Soil,
} from './story';

type Point = [number, number];
const idle = (c: Character, t: number, emote = 0, speed = 0) => c.animate(t, { speed, grounded: true, emote, riding: false, landed: 9 });
function villager(i: number): Character {
  const look = VILLAGER_PALETTES[i % 6];
  const c = makeCharacter(look.kind, look.palette);
  c.scale.setScalar(1.2);
  return c;
}
/** Walks a character toward a spot; true while still on the way. */
function walk(c: Character, to: Point, t: number, dt: number, speed = 3.4): boolean {
  const dx = to[0] - c.position.x;
  const dz = to[1] - c.position.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.1) return false;
  const go = Math.min(d, speed * dt);
  c.position.x += (dx / d) * go;
  c.position.z += (dz / d) * go;
  c.position.y = heightAt(c.position.x, c.position.z);
  c.rotation.y = Math.atan2(dx, dz);
  idle(c, t, 0, speed);
  return true;
}
const stand = (c: THREE.Object3D, [x, z]: Point) => c.position.set(x, heightAt(x, z), z);
/** Repeatable scatter: the same dots every visit. */
const dot = (i: number, k: number) => ((Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1 + 1) % 1;

/** A round patch of ground that follows the slope. */
function patch(x: number, z: number, r: number, color: string): THREE.Mesh {
  const geo = new THREE.RingGeometry(0.01, r, 28, 4).rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(x + p.getX(i), z + p.getZ(i)) + 0.07);
  geo.computeVertexNormals();
  const m = mesh(geo, lambert(color), false);
  m.position.set(x, 0, z);
  return m;
}

/* ------------------------------------------------------------- crops */

interface Crop {
  /** Height 0…1, from green to its ripe colour 0…1, and how far it droops 0…1. */
  set(grow: number, ripe: number, droop?: number): void;
  setCut(near: Point | null, all?: boolean): void;
}
/** Many stalks in two draws (stems and ears). */
function crop(parent: THREE.Object3D, spots: Point[], height: number, ripeColor: string): Crop {
  const stemMat = new THREE.MeshLambertMaterial({ color: '#4d9a45' });
  const earMat = new THREE.MeshLambertMaterial({ color: '#7cb342' });
  const stems = new THREE.InstancedMesh(new THREE.ConeGeometry(0.09, 1, 5).translate(0, 0.5, 0), stemMat, spots.length);
  const ears = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 6, 5).scale(1, 2.1, 1), earMat, spots.length);
  const green = [stemMat.color.clone(), earMat.color.clone()];
  const ripe = [new THREE.Color(ripeColor).multiplyScalar(0.85), new THREE.Color(ripeColor)];
  stems.castShadow = ears.castShadow = true;
  parent.add(stems, ears);
  const cut = new Set<number>();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const pos = new THREE.Vector3();
  const size = new THREE.Vector3();
  let last = '';
  const crop: Crop = {
    set(grow, ripeness, droop = 0) {
      const key = `${grow.toFixed(3)}|${ripeness.toFixed(2)}|${droop.toFixed(2)}|${cut.size}`;
      if (key === last) return;
      last = key;
      stems.visible = grow > 0.01;
      ears.visible = grow > 0.55;
      stemMat.color.copy(green[0]).lerp(ripe[0], ripeness);
      earMat.color.copy(green[1]).lerp(ripe[1], ripeness);
      spots.forEach(([x, z], i) => {
        const h = cut.has(i) ? 0.12 : Math.max(0.001, grow * height * (0.8 + dot(i, 5) * 0.4));
        e.set(droop * (0.9 + dot(i, 6) * 0.5) + (dot(i, 7) - 0.5) * 0.16, dot(i, 8) * 6, (dot(i, 9) - 0.5) * 0.16);
        q.setFromEuler(e);
        pos.set(x, heightAt(x, z) + 0.05, z);
        stems.setMatrixAt(i, m.compose(pos, q, size.set(1, h, 1)));
        const top = new THREE.Vector3(0, h, 0).applyQuaternion(q).add(pos);
        const s = cut.has(i) ? 0.001 : Math.max(0.001, (grow - 0.5) * 2);
        ears.setMatrixAt(i, m.compose(top, q, size.set(s, s, s)));
      });
      for (const im of [stems, ears]) {
        im.instanceMatrix.needsUpdate = true;
        im.computeBoundingSphere();
      }
    },
    setCut(near, all = false) {
      if (!near) cut.clear();
      spots.forEach(([x, z], i) => (all || (near && Math.hypot(near[0] - x, near[1] - z) < 2.2)) && cut.add(i));
      last = '';
    },
  };
  crop.set(0, 0);
  return crop;
}

/* ------------------------------------------------------------- sower */

export interface SowerView extends THREE.Group {
  reset(done: boolean): void;
  sow(at: Point): void;
  /** The last handful in the good soil: it fills up and turns gold. */
  ripen(): void;
  reap(at: Point): void;
  update(t: number, dt: number): void;
}
function bird(): THREE.Group {
  const g = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(0.2, 8, 6), lambert('#57534e'));
  body.scale.set(0.8, 0.85, 1.4);
  body.position.y = 0.26;
  const head = mesh(new THREE.SphereGeometry(0.13, 8, 6), lambert('#44403c'));
  head.position.set(0, 0.42, 0.24);
  const beak = mesh(new THREE.ConeGeometry(0.05, 0.16, 5).rotateX(Math.PI / 2), lambert('#f59e0b'));
  beak.position.set(0, 0.41, 0.42);
  const tail = mesh(new THREE.BoxGeometry(0.16, 0.04, 0.3), lambert('#292524'));
  tail.position.set(0, 0.3, -0.36);
  g.add(body, head, beak, tail);
  return bake(g, { key: 'field-bird' });
}
export function sowerView(): SowerView {
  const g = new THREE.Group() as SowerView;
  const ground = new THREE.Group();
  const COLORS: Record<Soil['key'], string> = { path: '#d6c3a0', rock: '#b8b0a3', thorn: '#8a7a52', good: '#6b4a2f' };
  const R = SOIL_REACH + 0.6;
  const spread = (at: Point, n: number, k: number, r = R - 1): Point[] =>
    Array.from({ length: n }, (_, i) => {
      const a = i * 2.39996 + k;
      const d = r * Math.sqrt((i + 0.6) / n);
      return [at[0] + Math.cos(a) * d, at[1] + Math.sin(a) * d];
    });
  for (const s of SOILS) {
    const [x, z] = s.at;
    ground.add(patch(x, z, R, COLORS[s.key]));
    if (s.key === 'path')
      // A trodden way with pale footprints.
      for (let i = 0; i < 10; i++) {
        const [px, pz] = [x - 4 + i * 0.9, z + (i % 2 ? 0.35 : -0.35)];
        const f = mesh(new THREE.CircleGeometry(0.22, 8).rotateX(-Math.PI / 2), lambert('#bfa77d'), false);
        f.scale.x = 1.5;
        f.position.set(px, heightAt(px, pz) + 0.1, pz);
        ground.add(f);
      }
    if (s.key === 'rock')
      spread(s.at, 26, 1.1, R - 0.4).forEach(([px, pz], i) => {
        const r = 0.22 + dot(i, 1) * 0.4;
        const b = mesh(new THREE.DodecahedronGeometry(r, 0), lambert(i % 3 ? '#8d8880' : '#a8a29e'));
        b.position.set(px, heightAt(px, pz) + r * 0.45, pz);
        b.rotation.set(i, i * 2, 0);
        ground.add(b);
      });
    if (s.key === 'good')
      // Furrows.
      for (let i = -3; i <= 3; i++) {
        const len = Math.sqrt(Math.max(0, (R - 0.5) ** 2 - (i * 1.25) ** 2)) * 2;
        const f = mesh(new THREE.CylinderGeometry(0.2, 0.2, len, 6).rotateZ(Math.PI / 2), lambert('#59391f'), false);
        f.position.set(x, heightAt(x, z + i * 1.25) + 0.02, z + i * 1.25);
        ground.add(f);
      }
  }
  bake(ground);
  g.add(ground);

  // Thorns that thicken around the seedlings.
  const thorns = new THREE.Group();
  const [tx, tz] = SOILS.find((s) => s.key === 'thorn')!.at;
  spread([0, 0], 34, 0.4, R - 0.5).forEach(([px, pz], i) => {
    for (let k = 0; k < 3; k++) {
      const c = mesh(new THREE.ConeGeometry(0.09, 1.2, 4).translate(0, 0.6, 0), lambert(i % 2 ? '#3f5d2a' : '#55652f'));
      c.position.set(px, heightAt(tx + px, tz + pz), pz);
      c.rotation.set((dot(i, k) - 0.5) * 1.8, 0, (dot(k, i) - 0.5) * 1.8);
      thorns.add(c);
    }
  });
  bake(thorns);
  thorns.position.set(tx, 0, tz);
  g.add(thorns);

  const crops = {
    path: crop(g, spread(SOILS[0].at, 14, 2), 0.3, '#d6b25e'),
    rock: crop(g, spread(SOILS[1].at, 18, 2), 0.8, '#a98a4f'),
    good: crop(g, spread(GOOD_SOIL.at, 26, 2), 1.5, '#e8b93a'),
    thorn: crop(g, spread(SOILS[3].at, 18, 2), 1, '#8a8a4a'),
  };
  const extra = crop(g, spread(GOOD_SOIL.at, 80, 4), 1.6, '#eec04a');
  // Seeds lying on the hard path until the birds come.
  const seeds = new THREE.Group();
  for (const [px, pz] of spread(SOILS[0].at, 24, 3, R - 1.6)) {
    const s = mesh(new THREE.SphereGeometry(0.09, 6, 4), lambert('#e9c46a'), false);
    s.position.set(px, heightAt(px, pz) + 0.12, pz);
    seeds.add(s);
  }
  bake(seeds);
  g.add(seeds);
  const birds = Array.from({ length: 4 }, () => bird());
  g.add(...birds);
  // Sheaves tied where the walker has reaped.
  const sheaves = SHEAVES.map((p) => {
    const s = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const c = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 5).translate(0, 0.75, 0), lambert('#e3b341'));
      c.rotation.set((dot(i, 3) - 0.5) * 0.6, 0, (dot(i, 4) - 0.5) * 0.6);
      s.add(c);
    }
    const tie = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.16, 10), lambert('#b45309'));
    tie.position.y = 0.72;
    s.add(tie);
    bake(s, { key: 'sheaf' });
    stand(s, p);
    g.add(s);
    return s;
  });

  /** Seconds since each ground was sown; negative while bare. */
  const age: Record<Soil['key'], number> = { path: -1, rock: -1, thorn: -1, good: -1 };
  let ripening = -1;
  g.reset = (done) => {
    for (const s of SOILS) age[s.key] = done ? 99 : -1;
    ripening = done ? 99 : -1;
    extra.setCut(null);
    crops.good.setCut(null);
    sheaves.forEach((s) => (s.visible = false));
  };
  g.sow = (at) => {
    const s = SOILS.find((o) => o.at === at);
    if (s && age[s.key] < 0) age[s.key] = 0;
  };
  g.ripen = () => (ripening = 0);
  g.reap = (at) => {
    const i = SHEAVES.indexOf(at);
    if (i < 0) return;
    sheaves[i].visible = true;
    extra.setCut(at);
    crops.good.setCut(at);
  };
  g.reset(false);
  const k = (a: number, from: number, len: number) => ease(Math.min(1, Math.max(0, (a - from) / len)));
  g.update = (t, dt) => {
    for (const s of SOILS) if (age[s.key] >= 0) age[s.key] += dt;
    if (ripening >= 0) ripening += dt;
    const p = age.path;
    seeds.visible = p >= 0 && p < 3.4;
    const [px, pz] = SOILS[0].at;
    birds.forEach((b, i) => {
      // Down onto the path, a few pecks, and off again.
      const down = k(p, 0.8 + i * 0.15, 1);
      const off = k(p, 4 + i * 0.12, 1.3);
      b.visible = p > 0.8 && off < 1;
      if (!b.visible) return;
      const a = i * 1.7 + 0.4;
      const far = (1 - down) * 9 + off * 14;
      const x = px + Math.cos(a) * (1.7 + far);
      const z = pz + Math.sin(a) * (1.7 + far);
      b.position.set(x, heightAt(px, pz) + 0.1 + (1 - down) * 6 + off * 8, z);
      b.rotation.set(down === 1 && off === 0 ? Math.max(0, Math.sin(t * 9 + i)) * 0.7 : 0, -a - Math.PI / 2 + (off ? Math.PI : 0), 0);
    });
    crops.path.set(0, 0);
    const r = age.rock;
    crops.rock.set(k(r, 0.2, 1.4), k(r, 2.4, 1.6), k(r, 2.8, 1.8) * 1.1);
    const th = age.thorn;
    crops.thorn.set(k(th, 0.4, 2) * 0.6 * (1 - 0.35 * k(th, 3, 2)), k(th, 3, 2), k(th, 3, 2) * 0.5);
    thorns.scale.y = 0.55 + 1.1 * k(th, 1.2, 3.2);
    const good = k(age.good, 0.6, 5);
    const full = k(ripening, 0.2, 3);
    const gold = k(ripening, 1.6, 2.6);
    crops.good.set(good * (0.5 + 0.5 * full), gold);
    extra.set(full, gold);
  };
  return g;
}

/* ------------------------------------------------------------- babel */

export interface BabelView extends THREE.Group {
  reset(done: boolean): void;
  setActive(on: boolean): void;
  /** Where the hanging brick is now, and whether letting go would land it. */
  aim(offset: number, good: boolean): void;
  drop(offset: number, landed: boolean): void;
  /** The builders stop and walk off in pairs. */
  scatter(): void;
  /** Heads to hang speech bubbles on: three builders, or one of each pair afterwards. */
  readonly speakers: THREE.Vector3[];
  update(t: number, dt: number): void;
}
const FLOOR_H = 1.35;
const floorWidth = (i: number) => 6.6 - i * 0.62;
/** One floor of the tower: courses of brick with darker joints. */
function floorMesh(i: number): THREE.Group {
  const w = floorWidth(i);
  const f = new THREE.Group();
  const body = mesh(new THREE.BoxGeometry(w, FLOOR_H - 0.08, w), lambert(i % 2 ? '#c9774a' : '#b9653c'));
  body.position.y = FLOOR_H / 2;
  f.add(body);
  for (const y of [0.36, 0.72, 1.08]) {
    const joint = mesh(new THREE.BoxGeometry(w + 0.04, 0.05, w + 0.04), lambert('#8a4526'), false);
    joint.position.y = y;
    f.add(joint);
  }
  for (const side of [0, 1, 2, 3]) {
    const n = Math.round(w / 1.3);
    for (let k = 0; k < n; k++) {
      const v = mesh(new THREE.BoxGeometry(0.05, 0.32, 0.05), lambert('#8a4526'), false);
      const along = (k + 0.5 - n / 2) * 1.3;
      const [vx, vz] = side < 2 ? [along, (side ? 1 : -1) * w * 0.502] : [(side === 2 ? 1 : -1) * w * 0.502, along];
      v.position.set(vx, [0.2, 0.54, 0.9][k % 3], vz);
      f.add(v);
    }
  }
  const lip = mesh(new THREE.BoxGeometry(w + 0.22, 0.12, w + 0.22), lambert('#e2b48b'));
  lip.position.y = FLOOR_H - 0.06;
  f.add(lip);
  return bake(f, { key: `babel-${i}` });
}
export function babelView(): BabelView {
  const g = new THREE.Group() as BabelView;
  const base = heightAt(...BABEL);
  const site = new THREE.Group();
  site.position.set(BABEL[0], base, BABEL[1]);
  g.add(site);
  const stone = mesh(new THREE.BoxGeometry(9.5, 0.9, 9.5), lambert('#d6c6a8'));
  stone.position.y = 0.05;
  const fixed = new THREE.Group();
  fixed.add(stone);
  // Heaps of bricks and a kiln beside the site.
  for (let i = 0; i < 24; i++) {
    const b = mesh(new THREE.BoxGeometry(0.8, 0.36, 0.42), lambert(i % 3 ? '#c06a3e' : '#a95730'));
    b.position.set(7 + (i % 4) * 0.86, 0.2 + Math.floor(i / 8) * 0.38, 2 + (Math.floor(i / 4) % 2) * 0.5);
    fixed.add(b);
  }
  const kiln = mesh(new THREE.SphereGeometry(1.5, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), lambert('#a8623c'));
  kiln.position.set(-8, 0, 2);
  const mouth = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.3, 12).rotateX(Math.PI / 2), lambert('#3b1d10'), false);
  mouth.position.set(-8, 0.45, 3.35);
  fixed.add(kiln, mouth);
  // The mast of the crane.
  const mast = mesh(new THREE.BoxGeometry(0.5, 17, 0.5), lambert('#7c5a3a'));
  mast.position.set(-5.8, 8.2, -1);
  fixed.add(mast);
  bake(fixed);
  site.add(fixed);

  const floors = Array.from({ length: BABEL_FLOORS }, (_, i) => {
    const f = floorMesh(i);
    site.add(f);
    return f;
  });
  const at = (i: number) => 0.5 + i * FLOOR_H;
  let laid = 0;
  let lean: number[] = [];
  const settle = () =>
    floors.forEach((f, i) => {
      f.visible = i < laid;
      f.position.set(lean[i] ?? 0, at(i), 0);
      f.rotation.set(0, 0, 0);
    });

  const arm = new THREE.Group();
  const beam = mesh(new THREE.BoxGeometry(12, 0.36, 0.36), lambert('#8b6843'));
  beam.position.set(-0.4, 0, -1);
  const stay = mesh(new THREE.BoxGeometry(0.2, 0.2, 1.4), lambert('#8b6843'));
  stay.position.set(0, 0, -0.4);
  arm.add(bake(new THREE.Group().add(beam)));
  site.add(arm);
  const hook = new THREE.Group();
  hook.add(stay);
  const rope = mesh(new THREE.CylinderGeometry(0.05, 0.05, 2, 6), lambert('#d6c6a8'), false);
  rope.position.y = -1;
  hook.add(rope);
  arm.add(hook);
  // The brick on the rope: green while it hangs over the tower, so timing needs no guessing.
  const hung = new THREE.Mesh(new THREE.BoxGeometry(1, FLOOR_H - 0.1, 1), new THREE.MeshLambertMaterial({ color: '#c9774a' }));
  hung.castShadow = true;
  hung.position.y = -2 - FLOOR_H / 2;
  hook.add(hung);
  const RED = new THREE.Color('#c9774a');
  const GREEN = new THREE.Color('#4ade80');

  const people = new THREE.Group();
  g.add(people);
  const HOME: Point[] = [
    [-157, 410.5],
    [-143.5, 410],
    [-155, 413],
    [-145, 413.5],
    [-160, 405],
    [-140, 405],
  ];
  const crew = HOME.map((p, i) => {
    const c = villager(i);
    stand(c, p);
    people.add(c);
    return c;
  });
  const goal = (i: number): Point => {
    const { at: a } = GROUPS[i % 3];
    return [a[0] + (i < 3 ? -0.9 : 0.9), a[1] - 1.6];
  };
  let gone = false;
  let falling: { f: THREE.Object3D; t: number; from: number; x: number; landed: boolean; y0: number } | null = null;
  let armY = at(0) + 4.4;
  g.setActive = (on) => {
    people.visible = arm.visible = on;
  };
  g.reset = (done) => {
    laid = done ? BABEL_FLOORS : 0;
    lean = done ? [0.1, -0.25, 0.2, -0.1, 0.35, 0.1] : [];
    gone = false;
    falling = null;
    armY = at(laid) + 4.4;
    crew.forEach((c, i) => {
      stand(c, HOME[i]);
      c.rotation.y = Math.atan2(BABEL[0] - HOME[i][0], BABEL[1] - HOME[i][1]);
    });
    settle();
  };
  g.aim = (offset, good) => {
    hook.position.x = offset;
    (hung.material as THREE.MeshLambertMaterial).color.copy(good ? GREEN : RED);
  };
  g.drop = (offset, landed) => {
    const f = floors[laid];
    if (!f) return;
    // A miss borrows the next floor for the fall, then puts it back.
    falling = { f, t: 0, from: arm.position.y - 2 - FLOOR_H, x: offset, landed, y0: at(laid) };
    f.visible = true;
    if (landed) {
      lean[laid] = offset * 0.4;
      laid += 1;
    }
  };
  g.scatter = () => (gone = true);
  const heads = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  Object.defineProperty(g, 'speakers', { value: heads });
  g.setActive(false);
  g.reset(false);
  g.update = (t, dt) => {
    if (falling) {
      const f = falling;
      f.t += dt;
      const drop = 14 * f.t * f.t;
      if (f.landed) {
        const y = Math.max(f.y0, f.from - drop);
        const slide = Math.min(1, f.t / 0.45);
        f.f.position.set(f.x + ((lean[laid - 1] ?? 0) - f.x) * slide, y, 0);
        if (y === f.y0 && slide === 1) falling = null;
      } else {
        const side = Math.sign(f.x) || 1;
        f.f.position.set(f.x + side * f.t * 5, f.from - drop, 0);
        f.f.rotation.z = -side * f.t * 3;
        if (f.f.position.y < -3) falling = null;
      }
      if (!falling) settle();
    }
    if (!people.visible) return;
    armY += (at(Math.min(laid, BABEL_FLOORS - 1)) + 4.4 - armY) * Math.min(1, dt * 2.5);
    arm.position.y = armY;
    const next = Math.min(laid, BABEL_FLOORS - 1);
    hung.visible = laid < BABEL_FLOORS && (!falling || falling.t > 0.7);
    hung.scale.set(floorWidth(next), 1, floorWidth(next));
    crew.forEach((c, i) => {
      if (gone && walk(c, goal(i), t, dt)) return;
      if (gone) c.rotation.y = 0;
      idle(c, t + i * 0.7, !gone && Math.sin(t * 1.4 + i * 2) > 0.3 ? 1 : gone && i < 3 && Math.sin(t * 1.6 + i) > 0 ? 1 : 0);
    });
    heads.forEach((h, i) => h.set(crew[i].position.x, crew[i].position.y + 3, crew[i].position.z));
  };
  return g;
}

/* ------------------------------------------------------------- joseph */

export interface JosephView extends THREE.Group {
  reset(done: boolean): void;
  setActive(on: boolean): void;
  /** Sacks on the scale. */
  setScale(n: number): void;
  /** Sacks piled by the storehouse, `per` in each column. */
  setStock(n: number, per: number): void;
  /** Gold fields in the good years, bare ones in the lean years. */
  setLean(lean: boolean): void;
  setMood(hungry: boolean): void;
  ring(): void;
  callBrothers(): void;
  give(at: Point, all: boolean): void;
  update(t: number, dt: number): void;
}
function sack(): THREE.Group {
  const s = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(0.5, 10, 7), lambert('#d8b984'));
  body.scale.set(1, 0.82, 0.8);
  body.position.y = 0.4;
  const neck = mesh(new THREE.ConeGeometry(0.2, 0.28, 8), lambert('#c9a56b'));
  neck.position.y = 0.88;
  const tie = mesh(new THREE.TorusGeometry(0.15, 0.04, 5, 10).rotateX(Math.PI / 2), lambert('#92400e'));
  tie.position.y = 0.8;
  s.add(body, neck, tie);
  return bake(s, { key: 'grain-sack' });
}
export function josephView(): JosephView {
  const g = new THREE.Group() as JosephView;
  const [sx, sz] = STOREHOUSE;
  const y = heightAt(sx, sz);
  const house = new THREE.Group();
  house.position.set(sx, y, sz);
  const wall = lambert('#e7d3a8');
  const box = (w: number, h: number, d: number, x: number, yy: number, z: number, m = wall) => {
    const b = mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(x, yy, z);
    house.add(b);
  };
  box(11, 5, 6, 0, 2.5, 0);
  box(11.8, 0.5, 6.8, 0, 5.2, 0, lambert('#c79a5b'));
  box(2.6, 3.2, 0.2, 0, 1.6, 3.05, lambert('#5b3a21'));
  box(3.2, 0.4, 0.4, 0, 3.4, 3.1, lambert('#a16207'));
  for (const x of [-3.7, 3.7]) box(1.2, 1.2, 0.2, x, 3.1, 3.02, lambert('#7c5a3a'));
  // Three round granaries behind the wall.
  for (const x of [-3.6, 0, 3.6]) {
    const drum = mesh(new THREE.CylinderGeometry(1.6, 1.7, 3, 16), lambert('#f0dfb8'));
    drum.position.set(x, 6.8, 0);
    const cap = mesh(new THREE.SphereGeometry(1.65, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), lambert('#b7793a'));
    cap.position.set(x, 8.3, 0);
    house.add(drum, cap);
  }
  bake(house);
  g.add(house);

  // The scale: a beam with two pans; the pan with sacks sinks.
  const [cx, cz] = GRAIN_SCALE;
  const scale = new THREE.Group();
  scale.position.set(cx, heightAt(cx, cz), cz - 1.8);
  const post = new THREE.Group();
  const foot = mesh(new THREE.CylinderGeometry(0.6, 0.75, 0.22, 14), lambert('#7c5a3a'));
  foot.position.y = 0.11;
  const pole = mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.9, 8), lambert('#8b6843'));
  pole.position.y = 1.5;
  post.add(foot, pole);
  bake(post);
  const beam = new THREE.Group();
  beam.position.y = 2.9;
  const bar = mesh(new THREE.BoxGeometry(4.4, 0.14, 0.14), lambert('#a16207'));
  beam.add(bar);
  const pans = [-2.1, 2.1].map((x) => {
    const p = new THREE.Group();
    p.position.x = x;
    const string = mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.5, 5), lambert('#d6c6a8'), false);
    string.position.y = -0.75;
    const dish = mesh(new THREE.CylinderGeometry(0.95, 0.7, 0.16, 16), lambert('#d4a24a'));
    dish.position.y = -1.55;
    p.add(string, dish);
    bake(p, { key: 'scale-pan' });
    beam.add(p);
    return p;
  });
  scale.add(post, beam);
  g.add(scale);
  const weighed = [[-0.4, 0, 0.2], [0.4, 0, 0.2], [0, 0, -0.4], [-0.2, 0.6, 0], [0.3, 0.62, 0.05]].map(([x, yy, z]) => {
    const s = sack();
    s.scale.setScalar(0.72);
    s.position.set(x, -1.5 + yy, z);
    pans[0].add(s);
    return s;
  });

  // The bell in its frame.
  const [bx, bz] = YEAR_BELL;
  const frame = new THREE.Group();
  for (const x of [-1, 1]) {
    const p = mesh(new THREE.BoxGeometry(0.24, 3, 0.24), lambert('#7c2d12'));
    p.position.set(x, 1.5, 0);
    frame.add(p);
  }
  const lintel = mesh(new THREE.BoxGeometry(2.7, 0.26, 0.4), lambert('#9a3412'));
  lintel.position.y = 3;
  frame.add(lintel);
  bake(frame);
  frame.position.set(bx, heightAt(bx, bz), bz - 1.8);
  const bell = new THREE.Group();
  const cup = mesh(new THREE.CylinderGeometry(0.42, 0.62, 1, 16), lambert('#ca8a04', { emissive: '#713f12', emissiveIntensity: 0.3 }));
  cup.position.y = -0.8;
  bell.add(cup);
  bell.position.y = 2.95;
  frame.add(bell);
  g.add(frame);

  // Up to 28 sacks: one draw per part of a sack.
  const MAX = 28;
  const pile = new THREE.Group();
  pile.position.set(sx + 7.2, y, sz + 2);
  g.add(pile);
  const proto = sack().children.map((m) => m as THREE.Mesh);
  const heaps = proto.map((m) => {
    const im = new THREE.InstancedMesh(m.geometry, m.material as THREE.Material, MAX);
    im.castShadow = im.receiveShadow = true;
    im.count = 0;
    pile.add(im);
    return im;
  });

  const rows = (x0: number): Point[] => Array.from({ length: 70 }, (_, i) => [x0 + (i % 7) * 1.05 + dot(i, 1) * 0.3, 378 + Math.floor(i / 7) * 1.5 + dot(i, 2) * 0.3]);
  const soil = new THREE.Group();
  const fields = [rows(100), rows(137)].map((r) => {
    const [fx, fz] = [r[0][0] + 3.2, 385];
    const bed = new THREE.PlaneGeometry(8.6, 16.5, 4, 8).rotateX(-Math.PI / 2);
    const p = bed.attributes.position;
    for (let i = 0; i < p.count; i++) p.setY(i, heightAt(fx + p.getX(i), fz + p.getZ(i)) + 0.06);
    const b = mesh(bed, lambert('#8a6a42'), false);
    b.position.set(fx, 0, fz);
    soil.add(b);
    return crop(g, r, 1.4, '#e8b93a');
  });
  bake(soil);
  g.add(soil);

  const people = new THREE.Group();
  g.add(people);
  const FOLK: Point[] = [
    [130, 398.5],
    [133, 399.5],
    [136, 398.5],
  ];
  const folk = FOLK.map((p, i) => {
    const c = villager(i + 1);
    stand(c, p);
    c.rotation.y = -Math.PI / 2 - 0.5;
    people.add(c);
    return c;
  });
  const FROM: Point[] = [
    [86, 408],
    [84, 411],
    [87, 414],
  ];
  const brothers = BROTHERS.map((_, i) => {
    const c = villager(i + 3);
    people.add(c);
    const s = sack();
    s.scale.setScalar(0.8);
    s.position.set(0, 1.75, -0.1);
    s.visible = false;
    c.add(s);
    return { c, s };
  });

  let hungry = false;
  let lean = false;
  let wither = 0;
  let called = false;
  let met = false;
  let swing = 0;
  let tilt = 0;
  let weight = 1;
  g.setScale = (n) => {
    weight = n;
    weighed.forEach((s, i) => (s.visible = i < n));
  };
  g.setStock = (n, per) => {
    const m = new THREE.Matrix4();
    const count = Math.min(MAX, Math.max(0, n));
    for (const im of heaps) {
      im.count = count;
      for (let i = 0; i < count; i++) {
        const col = Math.floor(i / per);
        im.setMatrixAt(i, m.makeRotationY(dot(i, 3) * 0.8).setPosition(col * 1.12, (i % per) * 0.72, (dot(i, 2) - 0.5) * 0.16));
      }
      im.instanceMatrix.needsUpdate = true;
      im.computeBoundingSphere();
    }
  };
  g.setLean = (on) => (lean = on);
  g.setMood = (on) => (hungry = on);
  g.ring = () => (swing = 1);
  g.callBrothers = () => (called = true);
  g.give = (at, all) => {
    const i = BROTHERS.indexOf(at);
    if (i >= 0) brothers[i].s.visible = true;
    met = all;
  };
  g.setActive = (on) => (people.visible = on);
  g.reset = (done) => {
    hungry = false;
    lean = false;
    wither = 0;
    called = met = false;
    g.setScale(1);
    g.setStock(done ? 7 : 0, 1);
    brothers.forEach(({ c, s }, i) => {
      stand(c, FROM[i]);
      s.visible = false;
    });
  };
  g.setActive(false);
  g.reset(false);
  g.update = (t, dt) => {
    wither += ((lean ? 1 : 0) - wither) * Math.min(1, dt * 1.6);
    if (Math.abs(wither - (lean ? 1 : 0)) < 0.01) wither = lean ? 1 : 0;
    for (const f of fields) f.set(1 - 0.72 * wither, 1 - 0.35 * wither, wither * 0.7);
    tilt += (weight * 0.05 - tilt) * Math.min(1, dt * 5);
    beam.rotation.z = tilt;
    for (const p of pans) p.rotation.z = -tilt;
    swing = Math.max(0, swing - dt * 0.45);
    bell.rotation.x = Math.sin(t * 9) * 0.5 * swing;
    if (!people.visible) return;
    folk.forEach((c, i) => {
      idle(c, t + i, hungry ? 0 : Math.sin(t * 1.1 + i * 2) > 0.4 ? 1 : 0);
      // Heads and shoulders down when there is not enough to eat.
      c.rotation.x = hungry ? 0.22 : 0;
    });
    brothers.forEach(({ c }, i) => {
      c.visible = called;
      if (!called || walk(c, BROTHERS_AT[i], t, dt, 6)) return;
      c.rotation.y = Math.PI / 2 + 0.4;
      idle(c, t + i * 0.8, met ? 2 : 0);
    });
  };
  return g;
}
/** The brothers stop just past the spot the walker steps to. */
const BROTHERS_AT: Point[] = BROTHERS.map(([x, z]) => [x - 1.3, z]);
