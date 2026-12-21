/**
 * "별을 따라서": snow on a quiet night, shepherds asleep in the field, three gates, the great star
 * over a small stable, and a caravan coming over the stone bridge. The child is never drawn, only a
 * warm light in the manger. Procedural meshes only, like the other scenes.
 */
import * as THREE from 'three';
import { animal, type Animal } from './animals';
import { bake } from './batch';
import { VILLAGER_PALETTES, makeCharacter, type Character } from './characters';
import { heightAt } from './island';
import { glowTexture } from './hanok';
import { glow } from './story-extra';
import { ease, handLantern, lambert, mesh } from './story-view';
import { CARAVAN_MEET, DOORS, GIFTS, MANGER, SHEPHERDS, STABLE, followChain } from './story';

type Point = [number, number];
/** field: asleep · doors: following · search: the star is up · stable · road: the caravan comes · guide · end. */
export type StarStage = 'field' | 'doors' | 'search' | 'stable' | 'road' | 'guide' | 'end';

export interface StarView extends THREE.Group {
  /** Snow and people are only there while the story is told. */
  setActive(on: boolean): void;
  setStage(s: StarStage): void;
  reset(done: boolean): void;
  wake(at: Point): void;
  knock(at: Point): void;
  give(at: Point): void;
  /** Starlight on the ground for a walker who lost the way. */
  setPath(points: Point[]): void;
  update(t: number, dt: number, now: { me: Point; eye: THREE.Vector3; night: number }): void;
}

const SHEPHERDS_AT: Point[] = [
  [118.2, 605.6],
  [116, 603.4],
  [118.2, 618.4],
];
/** Traveller, camel, traveller, camel…: on both sides of the stable, so the front stays open. */
const CARAVAN_AT: Point[] = [
  [113.4, 605.2],
  [120, 600.2],
  [113.6, 618.8],
  [120.2, 623.8],
  [114.6, 601.2],
  [124, 596.8],
  [115.6, 621.4],
  [124.4, 627.2],
];
export const soft = glowTexture();
const STAR_AT = new THREE.Vector3(STABLE[0], 33, STABLE[1]);
const GAP = 2.7;

/** Someone who walks: people and camels alike. */
export interface Walker {
  o: THREE.Object3D;
  move(t: number, speed: number, emote?: number): void;
}
export const person = (c: Character): Walker => ({ o: c, move: (t, speed, emote = 0) => c.animate(t, { speed, grounded: true, emote, riding: false, landed: 9 }) });
const beast = (a: Animal): Walker => ({ o: a, move: (t, speed) => a.animate(t, speed / 4) });

export function someone(look: number, scale = 1.2): Character {
  const p = VILLAGER_PALETTES[look];
  const c = makeCharacter(p.kind, p.palette);
  c.scale.setScalar(scale);
  return c;
}
export const stand = (o: THREE.Object3D, [x, z]: Point) => o.position.set(x, heightAt(x, z), z);
export const face = (o: THREE.Object3D, [x, z]: Point) => (o.rotation.y = Math.atan2(x - o.position.x, z - o.position.z));
/** Puts a walker on its new spot, turned the way it went; gives back its speed. */
function carryTo(w: Walker, [x, z]: Point, dt: number): number {
  const dx = x - w.o.position.x;
  const dz = z - w.o.position.z;
  const d = Math.hypot(dx, dz);
  if (d > 1e-3) w.o.rotation.y = Math.atan2(dx, dz);
  stand(w.o, [x, z]);
  return d / Math.max(dt, 1e-3);
}
/** Walks to a spot of its own; true once there. */
export function goTo(w: Walker, to: Point, t: number, dt: number, speed = 7): boolean {
  const { x, z } = w.o.position;
  const d = Math.hypot(to[0] - x, to[1] - z);
  if (d < 0.1) return true;
  const k = Math.min(1, (speed * dt) / d);
  carryTo(w, [x + (to[0] - x) * k, z + (to[1] - z) * k], dt);
  w.move(t, speed);
  return false;
}
export const dot = (i: number, k: number) => ((Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1 + 1) % 1;
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** A glow lying on the ground, bent to the slope. */
export function pool(x: number, z: number, r: number, color: string): THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> {
  const geo = new THREE.RingGeometry(0.01, r, 32, 6).rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(x + p.getX(i), z + p.getZ(i)) + 0.12);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: soft, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  m.position.set(x, 0, z);
  return m;
}

/** Four long rays and a round heart. */
function starTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  const ray = (len: number, w: number, turn: number, a: number) => {
    g.save();
    g.translate(128, 128);
    g.rotate(turn);
    const f = g.createLinearGradient(0, 0, len, 0);
    f.addColorStop(0, `rgba(255,255,255,${a})`);
    f.addColorStop(1, 'rgba(255,240,190,0)');
    g.fillStyle = f;
    g.beginPath();
    g.moveTo(0, -w);
    g.lineTo(len, 0);
    g.lineTo(0, w);
    g.fill();
    g.restore();
  };
  for (let i = 0; i < 4; i++) ray(i === 1 ? 126 : 108, 9, (i * Math.PI) / 2, 1);
  for (let i = 0; i < 4; i++) ray(62, 7, Math.PI / 4 + (i * Math.PI) / 2, 0.8);
  const heart = g.createRadialGradient(128, 128, 0, 128, 128, 70);
  heart.addColorStop(0, 'rgba(255,255,255,1)');
  heart.addColorStop(0.25, 'rgba(255,248,215,0.75)');
  heart.addColorStop(1, 'rgba(255,230,160,0)');
  g.fillStyle = heart;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** A soft column of light, brightest under the star. */
function beamTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 128;
  const g = c.getContext('2d')!;
  for (let y = 0; y < 128; y++) {
    const w = 5 + (y / 128) * 27;
    const f = g.createLinearGradient(32 - w, 0, 32 + w, 0);
    f.addColorStop(0, 'rgba(255,255,255,0)');
    f.addColorStop(0.5, `rgba(255,255,255,${0.85 - (y / 128) * 0.6})`);
    f.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = f;
    g.fillRect(32 - w, y, w * 2, 1);
  }
  return new THREE.CanvasTexture(c);
}

/** A small open stable with a thatched, snowy roof; its open side looks west to the village. */
function stable(): THREE.Group {
  const g = new THREE.Group();
  const wood = lambert('#8b5e34');
  const dark = lambert('#6b4423');
  const box = (w: number, h: number, d: number, x: number, y: number, z: number, m = wood) => {
    const b = mesh(new THREE.BoxGeometry(w, h, d), m);
    b.position.set(x, y, z);
    g.add(b);
  };
  box(9.6, 3.4, 0.25, 0, 1.7, -3);
  for (const s of [-1, 1]) {
    box(0.25, 3.4, 4.2, s * 4.7, 1.7, -0.9);
    box(0.36, 3.7, 0.36, s * 4.7, 1.85, 3, dark);
  }
  for (const y of [0.9, 1.9, 2.9]) box(9.7, 0.08, 0.32, 0, y, -3, dark);
  box(10, 0.35, 0.4, 0, 3.6, 3, dark);
  const roof = (r: number, long: number, color: string, y: number) => {
    const m = mesh(new THREE.CylinderGeometry(r, r, long, 18, 1, false, 0, Math.PI).rotateZ(Math.PI / 2), lambert(color));
    m.scale.y = 0.5;
    m.position.y = y;
    g.add(m);
  };
  roof(4.5, 11, '#c08f45', 3.55);
  roof(3.5, 10.6, '#f1f5f9', 4.18);
  // Straw on the floor and a heap at the back.
  const straw = lambert('#e2bd63');
  const floor = mesh(new THREE.CylinderGeometry(4.4, 4.6, 0.1, 24), straw, false);
  floor.scale.z = 0.75;
  floor.position.set(0, 0.08, 0.4);
  g.add(floor);
  for (const [x, y, z, r] of [[-1.1, 0.4, -1.8, 1.1], [0.6, 0.5, -2, 1.3], [1.9, 0.3, -1.5, 0.8]]) {
    const h = mesh(new THREE.SphereGeometry(r, 10, 7), straw);
    h.scale.y = 0.6;
    h.position.set(x, y, z);
    g.add(h);
  }
  bake(g);
  stand(g, STABLE);
  g.rotation.y = -Math.PI / 2;
  return g;
}

/** The feeding trough with straw: nothing in it but light. */
function manger(): THREE.Group {
  const g = new THREE.Group();
  const wood = lambert('#7c4a26');
  for (const s of [-1, 1]) {
    const side = mesh(new THREE.BoxGeometry(0.1, 0.6, 1.9), wood);
    side.position.set(s * 0.5, 0.82, 0);
    side.rotation.z = -s * 0.35;
    const end = mesh(new THREE.BoxGeometry(1, 0.5, 0.1), wood);
    end.position.set(0, 0.8, s * 0.9);
    g.add(side, end);
    for (const x of [-1, 1]) {
      const leg = mesh(new THREE.BoxGeometry(0.1, 1, 0.1), wood);
      leg.position.set(x * 0.22, 0.42, s * 0.75);
      leg.rotation.z = x * 0.5;
      g.add(leg);
    }
  }
  const straw = mesh(new THREE.SphereGeometry(0.5, 12, 7), lambert('#facc6b', { emissive: '#f59e0b', emissiveIntensity: 0.55 }), false);
  straw.scale.set(1, 0.42, 1.75);
  straw.position.y = 0.95;
  g.add(straw);
  bake(g);
  stand(g, MANGER);
  return g;
}

/** Gold in a small chest, resin in a jar with a wisp of smoke, oil in a tall bottle. */
function gifts(): THREE.Group[] {
  const gold = new THREE.Group();
  const chest = mesh(new THREE.BoxGeometry(0.8, 0.42, 0.55), lambert('#7c2d12'));
  chest.position.y = 0.22;
  gold.add(chest);
  for (let i = 0; i < 7; i++) {
    const c = mesh(new THREE.SphereGeometry(0.13, 8, 6), lambert('#facc15', { emissive: '#a16207', emissiveIntensity: 0.6 }), false);
    c.position.set((dot(i, 1) - 0.5) * 0.6, 0.47 + dot(i, 2) * 0.1, (dot(i, 3) - 0.5) * 0.36);
    gold.add(c);
  }
  const jar = new THREE.Group();
  const bowl = mesh(new THREE.SphereGeometry(0.34, 14, 10), lambert('#4d7c6f'));
  bowl.position.y = 0.34;
  const neck = mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.2, 12), lambert('#d6b46a'));
  neck.position.y = 0.68;
  jar.add(bowl, neck);
  for (let i = 0; i < 3; i++) {
    const puff = mesh(new THREE.SphereGeometry(0.07 + i * 0.03, 8, 6), lambert('#e2e8f0', { transparent: true, opacity: 0.45 - i * 0.1 }), false);
    puff.position.set(Math.sin(i * 2) * 0.08, 0.92 + i * 0.22, 0);
    jar.add(puff);
  }
  const bottle = new THREE.Group();
  const body = mesh(new THREE.CylinderGeometry(0.16, 0.3, 0.7, 14), lambert('#7e22ce'));
  body.position.y = 0.36;
  const lip = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.26, 10), lambert('#d6b46a'));
  lip.position.y = 0.82;
  const cork = mesh(new THREE.SphereGeometry(0.11, 8, 6), lambert('#92400e'));
  cork.position.y = 0.98;
  bottle.add(body, lip, cork);
  return [gold, jar, bottle].map((b, i) => {
    bake(b);
    stand(b, [118.7, GIFTS[i].at[1] + (i - 1) * -1.6]);
    b.rotation.y = -0.4;
    return b;
  });
}

const FLAKES = 620;
const SNOW_BOX = { r: 26, h: 20 };

export function starView(calm: boolean): StarView {
  const g = new THREE.Group() as StarView;
  g.add(stable(), manger());
  const cow = beast(animal('cow'));
  const donkey = beast(animal('donkey'));
  stand(cow.o, [123.4, 608.9]);
  stand(donkey.o, [123.4, 615.1]);
  cow.o.rotation.y = -Math.PI / 2 + 0.35;
  donkey.o.rotation.y = -Math.PI / 2 - 0.35;
  g.add(cow.o, donkey.o);
  const offered = gifts();
  g.add(...offered);

  /* the light in the manger */
  const warm = glow('#ffe2a0', 5.5, 0.8);
  warm.position.set(MANGER[0], heightAt(...MANGER) + 1.35, MANGER[1]);
  const warmPool = pool(...MANGER, 9, '#ffce7a');
  g.add(warm, warmPool);

  /* the great star, seen from anywhere on the island */
  const star = new THREE.Sprite(new THREE.SpriteMaterial({ map: starTexture(), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending }));
  star.position.copy(STAR_AT);
  const beamMat = new THREE.SpriteMaterial({ map: beamTexture(), color: '#fff3c4', transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
  const ground = heightAt(...STABLE);
  const beam = new THREE.Sprite(beamMat);
  beam.scale.x = 13;
  beam.position.copy(STAR_AT);
  g.add(star, beam);

  /* small stars all over the sky, around the camera so they are never reached */
  const COUNT = 760;
  const FEW = 170;
  const at = new Float32Array(COUNT * 3);
  const shade = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const a = dot(i, 1) * Math.PI * 2;
    const y = 0.07 + dot(i, 2) * 0.9;
    const r = Math.sqrt(1 - y * y);
    at.set([Math.cos(a) * r * 900, y * 900, Math.sin(a) * r * 900], i * 3);
    const b = 0.45 + dot(i, 3) * 0.55;
    shade.set([b, b, b * (0.8 + dot(i, 4) * 0.2)], i * 3);
  }
  const skyGeo = new THREE.BufferGeometry();
  skyGeo.setAttribute('position', new THREE.BufferAttribute(at, 3));
  skyGeo.setAttribute('color', new THREE.BufferAttribute(shade, 3));
  const skyMat = new THREE.PointsMaterial({ size: 3.2, sizeAttenuation: false, map: soft, vertexColors: true, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending });
  const sky = new THREE.Points(skyGeo, skyMat);
  sky.frustumCulled = false;
  g.add(sky);

  /* snow: one draw, falling around the walker */
  const flakes = new Float32Array(FLAKES * 3);
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(flakes, 3));
  const snowMat = new THREE.PointsMaterial({ size: 0.34, map: soft, color: '#ffffff', transparent: true, opacity: 0, depthWrite: false });
  const snow = new THREE.Points(snowGeo, snowMat);
  snow.frustumCulled = false;
  g.add(snow);

  /* light over the shepherds' field */
  const [fx, fz] = [-42.5, 764.5];
  const skyLight = glow('#fff2c0', 44, 0);
  skyLight.position.set(fx, heightAt(fx, fz) + 17, fz);
  const fieldPool = pool(fx, fz, 24, '#ffe9ad');
  const sparkAt = new Float32Array(26 * 3);
  for (let i = 0; i < 26; i++) {
    const a = dot(i, 5) * Math.PI * 2;
    const r = 3 + dot(i, 6) * 8;
    sparkAt.set([Math.cos(a) * r, dot(i, 7) * 9, Math.sin(a) * r], i * 3);
  }
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkAt, 3));
  const sparkMat = new THREE.PointsMaterial({ size: 1.5, map: soft, color: '#fff3c4', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.position.set(fx, heightAt(fx, fz) + 8, fz);
  g.add(skyLight, fieldPool, sparks);

  /* starlight on the ground */
  const GLINTS = 14;
  const glintMat = new THREE.MeshBasicMaterial({ map: soft, color: '#ffdf80', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const glints = new THREE.InstancedMesh(new THREE.PlaneGeometry(3.4, 3.4).rotateX(-Math.PI / 2), glintMat, GLINTS);
  glints.count = 0;
  glints.frustumCulled = false;
  g.add(glints);

  // After the sea, which is see-through too and would wipe the light off below the horizon.
  for (const o of [warm, warmPool, star, beam, snow, skyLight, fieldPool, sparks, glints]) o.renderOrder = 2;

  /* people */
  // Taken out of the scene between tellings, so people nobody sees cost nothing.
  const people = new THREE.Group();
  const straw = lambert('#d9b36c');
  const shepherds = SHEPHERDS.map((_, i) => {
    const c = someone([5, 0, 2][i]);
    const hat = mesh(new THREE.ConeGeometry(0.78, 0.42, 18), straw);
    hat.position.y = 0.52;
    c.head.add(hat);
    const staff = mesh(new THREE.CylinderGeometry(0.035, 0.045, 2, 6), lambert('#6b4a32'));
    staff.position.set(0.62, 0.95, 0.18);
    c.add(staff);
    people.add(c);
    return { ...person(c), awake: false };
  });
  const keepers = DOORS.map(([x, z], i) => {
    const c = someone([1, 4, 3][i], 1.15);
    const inward = z > 680 ? 1 : -1;
    const lamp = handLantern();
    lamp.position.set(0.3, 0.8, 0.2);
    c.add(lamp);
    people.add(c);
    return { ...person(c), from: [x, z + inward * 4.6] as Point, to: [x, z + inward * 2.4] as Point, called: false };
  });
  const couple = [-1, 1].map((s) => {
    const c = s < 0
      ? makeCharacter('hanbok', { top: '#dbeafe', bottom: '#3b82f6', accent: '#1e40af', skin: '#ffe4cf', hair: '#2b2118' })
      : makeCharacter('hanbok', { top: '#e7d3a8', bottom: '#92602f', accent: '#5b3418', skin: '#f3d2b5', hair: '#3f2d20' });
    c.scale.setScalar(1.15);
    stand(c, [MANGER[0] + 1.4, MANGER[1] + s * 2.1]);
    face(c, MANGER);
    c.rotation.order = 'YXZ';
    c.rotation.x = 0.16;
    people.add(c);
    return person(c);
  });
  const caravan = Array.from({ length: CARAVAN_AT.length }, (_, i) => {
    if (i % 2) {
      const camel = beast(animal('camel'));
      people.add(camel.o);
      return camel;
    }
    const c = makeCharacter('hanbok', [
      { top: '#fde68a', bottom: '#7c2d12', accent: '#b91c1c', skin: '#c68a5e', hair: '#1c1917' },
      { top: '#c4b5fd', bottom: '#312e81', accent: '#facc15', skin: '#f3d2b5', hair: '#57534e' },
      { top: '#99f6e4', bottom: '#134e4a', accent: '#f97316', skin: '#8d5a3a', hair: '#1c1917' },
      { top: '#fecdd3', bottom: '#881337', accent: '#fde68a', skin: '#e0ac84', hair: '#292524' },
    ][i / 2]);
    c.scale.setScalar(1.2);
    // A wound cloth for the head on the long way.
    const wrap = mesh(new THREE.TorusGeometry(0.4, 0.16, 8, 18).rotateX(Math.PI / 2), lambert(['#fafaf9', '#fde68a', '#fb923c', '#a5b4fc'][i / 2]));
    wrap.position.y = 0.4;
    c.head.add(wrap);
    people.add(c);
    return person(c);
  });

  let stage: StarStage = 'field';
  let done = false;
  let telling = false;
  let clock = 0;
  let field = 0;
  let rise = 0;
  let many = 0;
  let pathOn = 0;
  let hang = 1;
  let leader: Point = [0, 0];
  let parked = false;
  const given = [0, 0, 0];

  g.setActive = (on) => {
    telling = on;
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    if (s === 'road') {
      leader = [0, 462];
      caravan.forEach((w, i) => stand(w.o, [0, 462 - (i + 1) * GAP]));
      parked = false;
    }
  };
  g.wake = (p) => {
    const i = SHEPHERDS.indexOf(p);
    if (i >= 0) shepherds[i].awake = true;
  };
  g.knock = (p) => {
    const i = DOORS.indexOf(p);
    if (i >= 0) keepers[i].called = true;
  };
  g.give = (p) => {
    const i = GIFTS.findIndex((x) => x.at === p);
    if (i >= 0) given[i] = Math.max(given[i], 0.01);
  };
  g.setPath = (points) => {
    pathOn = points.length ? 1 : 0;
    if (!points.length) return;
    const m = new THREE.Matrix4();
    glints.count = Math.min(GLINTS, points.length);
    points.slice(0, GLINTS).forEach(([x, z], i) => glints.setMatrixAt(i, m.makeTranslation(x, heightAt(x, z) + 0.16, z)));
    glints.instanceMatrix.needsUpdate = true;
  };
  g.reset = (d) => {
    done = d;
    stage = d ? 'end' : 'field';
    rise = many = d ? 1 : 0;
    field = pathOn = 0;
    parked = false;
    shepherds.forEach((s, i) => {
      s.awake = false;
      s.o.rotation.set(0, i * 2.1 + 0.4, 0);
      stand(s.o, SHEPHERDS[i]);
    });
    keepers.forEach((k) => {
      k.called = false;
      stand(k.o, k.from);
    });
    given.fill(d ? 1 : 0);
  };
  g.setActive(false);
  g.reset(false);

  function updatePeople(t: number, dt: number, me: Point): void {
    const near = Math.hypot(me[0] - MANGER[0], me[1] - MANGER[1]);
    // The shepherds: asleep, then behind the walker, then around the stable.
    if (stage === 'field') {
      shepherds.forEach((s, i) => {
        if (s.awake) {
          face(s.o, me);
          s.o.rotation.x = 0;
          s.o.position.y = heightAt(...SHEPHERDS[i]);
          s.move(t + i, 0, 1);
        } else {
          s.move(t * 0.5 + i, 0);
          s.o.rotation.x = 0.3 + Math.sin(t * 1.2 + i) * 0.05;
          s.o.position.y = heightAt(...SHEPHERDS[i]) - 0.32;
        }
      });
    } else if (stage === 'doors' || stage === 'search') {
      const chain = followChain(shepherds.map((s) => [s.o.position.x, s.o.position.z] as Point), me, 2.3);
      shepherds.forEach((s, i) => {
        s.o.rotation.x = 0;
        s.move(t + i, carryTo(s, chain[i], dt));
      });
    } else {
      shepherds.forEach((s, i) => {
        if (!goTo(s, SHEPHERDS_AT[i], t + i, dt)) return;
        face(s.o, MANGER);
        s.move(t + i, 0, stage === 'end' ? 1 : 0);
      });
    }
    keepers.forEach((k, i) => {
      k.o.visible = k.called && (stage === 'field' || stage === 'doors' || stage === 'search');
      if (!k.o.visible || !goTo(k, k.to, t, dt, 2.4)) return;
      face(k.o, DOORS[i]);
      k.move(t + i, 0, 1);
    });
    couple.forEach((c, i) => {
      c.move(t * 0.7 + i, 0);
    });
    const shown = stage === 'road' || stage === 'guide' || stage === 'end';
    for (const w of caravan) w.o.visible = shown;
    if (!shown) return;
    if (stage === 'road') {
      const z = Math.min(CARAVAN_MEET[1] - 5, leader[1] + 8 * dt);
      leader = [CARAVAN_MEET[0], z];
    } else leader = me;
    if (stage !== 'road' && near < 17) parked = true;
    if (parked) {
      caravan.forEach((w, i) => {
        if (!goTo(w, CARAVAN_AT[i], t + i, dt, 8)) return;
        face(w.o, MANGER);
        w.move(t + i, 0, stage === 'end' ? 1 : 0);
      });
      return;
    }
    const chain = followChain(caravan.map((w) => [w.o.position.x, w.o.position.z] as Point), leader, GAP);
    caravan.forEach((w, i) => w.move(t + i, carryTo(w, chain[i], dt)));
  }

  g.update = (t, dt, { me, eye, night }) => {
    const to = (from: number, goal: number, speed: number) => from + Math.max(-speed * dt, Math.min(speed * dt, goal - from));
    clock += dt;
    cow.move(t, 0);
    donkey.move(t + 2, 0);

    const lit = done || telling;
    const dark = 0.35 + 0.65 * night;
    warm.visible = warmPool.visible = lit;
    warm.material.opacity = 0.8 * dark * (0.92 + Math.sin(t * 2.1) * 0.08);
    warmPool.material.opacity = 0.75 * dark;

    rise = to(rise, done || (telling && !['field', 'doors'].includes(stage)) ? 1 : 0, 0.5);
    const up = ease(rise) * night;
    star.visible = beam.visible = up > 0.01;
    // High up it shows from the whole island; it comes down over the roof for whoever arrives.
    const far = ease(Math.min(1, Math.max(0, (Math.hypot(me[0] - STABLE[0], me[1] - STABLE[1]) - 22) / 50)));
    hang += (far - hang) * Math.min(1, dt * 1.5);
    star.position.y = ground + 9.8 + (STAR_AT.y - ground - 9.8) * hang;
    beam.scale.y = star.position.y - ground;
    beam.position.y = (star.position.y + ground) / 2;
    star.scale.setScalar((9 + 8 * hang) * (0.4 + 0.6 * ease(rise)) * (1 + (calm ? 0 : Math.sin(t * 2.4) * 0.05)));
    star.material.opacity = up;
    beamMat.opacity = up * 0.4;

    many = to(many, done || stage === 'end' ? 1 : 0, 0.35);
    skyMat.opacity = night * 0.95;
    sky.visible = lit && night > 0.02;
    if (sky.visible) {
      sky.position.copy(eye);
      skyGeo.setDrawRange(0, Math.round(FEW + (COUNT - FEW) * many));
    }

    snowMat.opacity = to(snowMat.opacity, telling && !calm ? 0.9 : 0, 0.5);
    snow.visible = snowMat.opacity > 0.01;
    if (snow.visible) {
      const { r, h } = SNOW_BOX;
      for (let i = 0; i < FLAKES; i++) {
        const sway = Math.sin(clock * 0.9 + i) * 0.5;
        flakes[i * 3] = eye.x + mod(dot(i, 8) * r * 2 + sway + clock * 0.5 - eye.x, r * 2) - r;
        flakes[i * 3 + 1] = eye.y + mod(dot(i, 9) * h - clock * (1.3 + dot(i, 10) * 0.9) - eye.y, h) - h * 0.55;
        flakes[i * 3 + 2] = eye.z + mod(dot(i, 11) * r * 2 - sway - eye.z, r * 2) - r;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }

    field = to(field, telling && stage === 'field' ? 1 : 0, 0.55);
    skyLight.visible = fieldPool.visible = sparks.visible = field > 0.01;
    skyLight.material.opacity = 0.75 * field;
    fieldPool.material.opacity = 0.7 * field;
    sparkMat.opacity = field;
    if (!calm) sparks.rotation.y = t * 0.12;

    glintMat.opacity = to(glintMat.opacity, pathOn * (calm ? 1 : 0.88 + Math.sin(t * 4) * 0.12), 1.2);
    glints.visible = glintMat.opacity > 0.01;

    offered.forEach((o, i) => {
      if (given[i] > 0) given[i] = Math.min(1, given[i] + dt * 2.5);
      o.visible = given[i] > 0;
      o.scale.setScalar(Math.max(0.01, 1.25 * ease(given[i])));
    });
    if (telling) updatePeople(t, dt, me);
  };
  return g;
}
