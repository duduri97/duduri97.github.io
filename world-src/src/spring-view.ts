/**
 * Scenes for the three spring stories: the evening road to a small house, a fishing boat before
 * sunrise with a fire on the shore, and a barley field with reapers. Procedural meshes only. The
 * one who walks along and the one on the shore are never drawn as a person, only as light.
 */
import * as THREE from 'three';
import { bake } from './batch';
import type { Character } from './characters';
import { roofGeometry } from './hanok';
import { SEA_LEVEL, ZONES, heightAt } from './island';
import { EARS_KEPT, HEAVES, PLENTY_FROM, REAPED, lengthOf, pointAt, type Glean, type Walk } from './spring-play';
import {
  EMMAUS_BOARD, EMMAUS_FRIEND, EMMAUS_HOUSE, EMMAUS_ROAD, FIELD, FIELD_ROWS, FOREMAN, GATHERED, NAOMI, NET_SPOT, SHORE_DOCK, SHORE_FIRE, SHORE_SEAT, SIDES, THRESH,
} from './story';
import { glow } from './story-extra';
import { dot, face, goTo, person, soft, someone, stand, type Walker } from './story-star';
import { ease, handLantern, lambert, mesh } from './story-view';

type Point = [number, number];
const clamp = (k: number) => Math.min(1, Math.max(0, k));
export const toward = (from: number, goal: number, by: number) => from + Math.max(-by, Math.min(by, goal - from));
/** The sea is a see-through sheet, so whatever glows is drawn after it. */
export function late<T extends THREE.Object3D>(o: T): T {
  o.traverse((c) => (c.renderOrder = 2));
  return o;
}

export interface Light extends THREE.Group {
  /** 0 out … 1 as bright as it walks along … more when it flares up. */
  shine(k: number, t: number): void;
}
/** A warm light at the height of a face, with its glow on the ground. */
export function warmLight(size = 1): Light {
  const l = new THREE.Group() as Light;
  const core = glow('#fff6d6', 3.4 * size);
  const halo = glow('#fbbf24', 9 * size, 0.42);
  core.position.y = halo.position.y = 1.7 * size;
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(9 * size, 9 * size).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: soft, color: '#ffd68a', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  floor.position.y = 0.16;
  l.add(floor, halo, core);
  late(l);
  l.shine = (k, t) => {
    l.visible = k > 0.01;
    const pulse = 1 + Math.sin(t * 2.2) * 0.05;
    core.scale.setScalar(3.4 * size * pulse * (0.5 + 0.5 * k));
    halo.scale.setScalar(9 * size * (0.4 + 0.6 * k));
    core.material.opacity = Math.min(1, k);
    halo.material.opacity = 0.42 * Math.min(1, k);
    floor.material.opacity = 0.6 * Math.min(1, k);
  };
  return l;
}

/** Small lights that rise and go out. */
export function sparks(n: number): THREE.Group & { burst(at: THREE.Vector3): void; step(dt: number): void } {
  const g = new THREE.Group() as THREE.Group & { burst(at: THREE.Vector3): void; step(dt: number): void };
  const all = Array.from({ length: n }, () => {
    const s = glow('#ffe7a3', 0.7, 0);
    g.add(s);
    return s;
  });
  late(g);
  let age = 99;
  g.burst = (at) => {
    g.position.copy(at);
    age = 0;
  };
  g.step = (dt) => {
    age += dt;
    g.visible = age < 4.5;
    if (!g.visible) return;
    all.forEach((s, i) => {
      const k = clamp((age - dot(i, 1) * 1.4) / 3);
      const a = dot(i, 2) * 6.3 + k * 1.5;
      const r = 0.4 + dot(i, 3) * 1.6 + k;
      s.position.set(Math.cos(a) * r, 0.4 + k * (3 + dot(i, 4) * 3), Math.sin(a) * r);
      s.material.opacity = k > 0 ? Math.sin(Math.PI * k) * 0.9 : 0;
    });
  };
  return g;
}

export function bread(r = 0.26): THREE.Mesh {
  const b = mesh(new THREE.SphereGeometry(r, 12, 8), lambert('#d99a4e'));
  b.scale.y = 0.55;
  return b;
}

/* -------------------------------------------------- the road to Emmaus */

export type RoadStage = 'wait' | 'walk' | 'door' | 'table' | 'known' | 'met' | 'end';
export interface EmmausView extends THREE.Group {
  /** People and the light show only while the story is played. */
  setActive(on: boolean): void;
  setStage(s: RoadStage): void;
  update(t: number, dt: number, now: { me: Point; walk: Walk }): void;
}

/** A low thatched house facing the sea, with a lit doorway. */
function cottage(): THREE.Group {
  const g = new THREE.Group();
  const wall = mesh(new THREE.BoxGeometry(8.6, 2.6, 5.8), lambert('#e8d8b8'));
  wall.position.y = 1.3;
  const base = mesh(new THREE.BoxGeometry(9.4, 0.3, 6.8), lambert('#a8a29e'));
  base.position.y = 0.12;
  const roof = mesh(roofGeometry(5.8, 4.4, 2.4), lambert('#c9a24f', { side: THREE.DoubleSide }));
  roof.position.y = 2.55;
  g.add(base, wall, roof);
  for (const x of [-4.2, -1.5, 1.5, 4.2]) {
    const post = mesh(new THREE.BoxGeometry(0.24, 2.6, 0.24), lambert('#7c4a2d'));
    post.position.set(x, 1.3, 2.95);
    g.add(post);
  }
  const warm = lambert('#ffe1a1', { emissive: '#f59e0b', emissiveIntensity: 0.75 });
  const door = mesh(new THREE.BoxGeometry(1.5, 2, 0.08), warm, false);
  door.position.set(2.8, 1.25, 2.93);
  const pane = mesh(new THREE.BoxGeometry(1.7, 1, 0.08), warm, false);
  pane.position.set(-2.8, 1.6, 2.93);
  g.add(door, pane);
  for (const [x, y, w, h] of [[2.8, 1.25, 0.08, 2], [-2.8, 1.6, 0.08, 1], [-2.8, 1.6, 1.7, 0.08]]) {
    const bar = mesh(new THREE.BoxGeometry(w, h, 0.1), lambert('#7c4a2d'), false);
    bar.position.set(x, y, 2.97);
    g.add(bar);
  }
  return bake(g);
}

export function emmausView(calm: boolean): EmmausView {
  const g = new THREE.Group() as EmmausView;
  const house = cottage();
  stand(house, EMMAUS_HOUSE);
  g.add(house);
  const porch = glow('#ffb55e', 5, 0.55);
  porch.position.set(EMMAUS_HOUSE[0] + 2.8, heightAt(...EMMAUS_HOUSE) + 1.6, EMMAUS_HOUSE[1] + 3.6);
  g.add(late(porch));

  const board = new THREE.Group();
  const mat = mesh(new THREE.BoxGeometry(5.2, 0.08, 4), lambert('#cdb27a'));
  const top = mesh(new THREE.BoxGeometry(2.4, 0.14, 1.2), lambert('#8a4b25'));
  top.position.y = 0.62;
  board.add(mat, top);
  for (const x of [-0.95, 0.95]) {
    const leg = mesh(new THREE.BoxGeometry(0.16, 0.56, 0.9), lambert('#6f3a1b'));
    leg.position.set(x, 0.32, 0);
    board.add(leg);
  }
  for (const [x, z] of [[-0.85, 0.25], [0.85, 0.25], [0.55, -0.35]]) {
    const cup = mesh(new THREE.CylinderGeometry(0.13, 0.1, 0.2, 10), lambert('#fafaf9'));
    cup.position.set(x, 0.79, z);
    board.add(cup);
  }
  const plate = mesh(new THREE.CylinderGeometry(0.46, 0.36, 0.06, 18), lambert('#e7e5e4'));
  plate.position.set(0, 0.72, 0);
  board.add(plate);
  bake(board);
  stand(board, EMMAUS_BOARD);
  g.add(board);
  // Two halves that lie together until the bread is broken.
  const halves = [-1, 1].map((s) => {
    const h = mesh(new THREE.SphereGeometry(0.32, 14, 8, s < 0 ? Math.PI / 2 : -Math.PI / 2, Math.PI).rotateY(Math.PI), lambert('#d99a4e', { side: THREE.DoubleSide }));
    h.scale.y = 0.62;
    h.position.y = 0.86;
    board.add(h);
    return { h, s };
  });

  const people = new THREE.Group();
  const friend = person(someone(3));
  const lantern = handLantern();
  lantern.position.set(0.35, 0.85, 0.2);
  friend.o.add(lantern);
  people.add(friend.o);
  // Those who stayed behind, keeping each other company.
  const others = ([[-3, 566.5], [-1.4, 569.6], [2.6, 569.2], [3.6, 565.4]] as Point[]).map((p, i) => {
    const w = person(someone([1, 4, 0, 5][i], i === 2 ? 1 : 1.2));
    stand(w.o, p);
    face(w.o, GATHERED);
    people.add(w.o);
    return w;
  });
  const lamp = warmLight();
  people.add(lamp);
  const rise = sparks(calm ? 6 : 16);
  people.add(rise);

  let stage: RoadStage = 'wait';
  let since = 0;
  let glowing = 0;
  let broken = 0;
  const lampAt = new THREE.Vector3();
  const SEAT: Point = [EMMAUS_BOARD[0], EMMAUS_BOARD[1] - 1.7];
  const FRIEND_SEAT: Point = [EMMAUS_BOARD[0] - 2.3, EMMAUS_BOARD[1] + 0.3];
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
    if (s === 'wait') {
      stand(friend.o, [EMMAUS_FRIEND[0] + 1.6, EMMAUS_FRIEND[1] - 1]);
      friend.o.rotation.y = 0;
      glowing = broken = 0;
      lampAt.set(EMMAUS_ROAD[0][0], heightAt(...EMMAUS_ROAD[0]), EMMAUS_ROAD[0][1]);
    }
    if (s === 'end') broken = 1;
    if (s === 'known') rise.burst(lampAt.clone().setY(lampAt.y + 0.6));
  };
  g.setActive(false);
  g.setStage('wait');

  const settle = (w: Walker, to: Point, look: Point, t: number, dt: number, speed = 7) => {
    if (goTo(w, to, t, dt, speed)) {
      face(w.o, look);
      w.move(t, 0);
    }
  };
  g.update = (t, dt, { me, walk }) => {
    since += dt;
    porch.material.opacity = 0.5 + (calm ? 0 : Math.sin(t * 1.7) * 0.06);
    broken = toward(broken, stage === 'known' || stage === 'met' || stage === 'end' ? 1 : 0, dt * 1.6);
    for (const { h, s } of halves) {
      h.position.x = s * 0.24 * ease(broken);
      h.rotation.z = -s * 0.3 * ease(broken);
    }
    if (!people.parent) return;
    others.forEach((w, i) => {
      if (stage === 'met') face(w.o, me);
      w.move(t + i * 1.3, 0, stage === 'met' ? 1 : 0);
    });
    // The light: beside the road, then to the table; it flares up and is gone.
    let want = stage === 'wait' ? 0 : 1;
    if (stage === 'walk' || stage === 'door') {
      const { at } = pointAt(EMMAUS_ROAD, walk.s);
      lampAt.set(at[0], heightAt(...at), at[1]);
      if (!walk.near && stage === 'walk') want = 0.55;
    } else if (stage === 'table') lampAt.lerp(new THREE.Vector3(SEAT[0], heightAt(...SEAT), SEAT[1]), 1 - Math.exp(-dt * 2.2));
    if (stage === 'known') want = since < 1.1 ? 1.9 : 0;
    if (stage === 'met' || stage === 'end') want = 0;
    glowing = toward(glowing, want, dt * (stage === 'known' ? 1.7 : 1.1));
    lamp.position.copy(lampAt);
    if (!calm) lamp.position.y += Math.sin(t * 1.8) * 0.08;
    lamp.shine(glowing, t);
    rise.step(dt);

    if (stage === 'wait') {
      // Head down: nothing left to look forward to.
      friend.o.rotation.x = 0.16;
      friend.move(t * 0.6, 0);
      return;
    }
    friend.o.rotation.x = 0;
    if (stage === 'walk') {
      const { at, dir } = pointAt(EMMAUS_ROAD, Math.max(0, walk.s - 0.6));
      goTo(friend, [at[0] - dir[1] * 2.1, at[1] + dir[0] * 2.1], t, dt, 10) && friend.move(t, 0);
    } else if (stage === 'door') settle(friend, [EMMAUS_ROAD.at(-1)![0] - 5.6, EMMAUS_ROAD.at(-1)![1] - 2.2], me, t, dt);
    else if (stage === 'table') settle(friend, FRIEND_SEAT, SEAT, t, dt, 5);
    else if (stage === 'known' && since < 2.6) {
      face(friend.o, SEAT);
      friend.move(t, 0, 1);
    } else {
      // Off again into the night, at the walker's heels.
      const [x, z] = [friend.o.position.x, friend.o.position.z];
      const d = Math.hypot(me[0] - x, me[1] - z);
      if (d > 40) stand(friend.o, [me[0] + 1.8, me[1] - 3]);
      else if (d > 2.6) goTo(friend, me, t, dt, Math.min(19, 5 + d * 2));
      else friend.move(t, 0, stage === 'met' ? 1 : 0);
    }
  };
  return g;
}

/* ------------------------------------------------ morning by the shore */

export type ShoreStage = 'dock' | 'night' | 'called' | 'full' | 'ashore' | 'served' | 'end';
export interface ShoreView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: ShoreStage): void;
  /** The net flies out over one side (0 left, 1 right). */
  cast(side: number): void;
  /** How much of the full net is in, 0…HEAVES, and how tight it is. */
  haul(done: number, tight: number): void;
  update(t: number, dt: number): void;
}

/** An open boat with a flat deck, bow toward -x, deck at y = 0. */
function fishingBoat(): THREE.Group {
  const g = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-8.2, 2.7);
  shape.lineTo(3.4, 3.2);
  shape.quadraticCurveTo(7.6, 2.5, 9.4, 0);
  shape.quadraticCurveTo(7.6, -2.5, 3.4, -3.2);
  shape.lineTo(-8.2, -2.7);
  shape.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: false }).rotateX(-Math.PI / 2), lambert('#8a4b25'));
  hull.position.y = -1.74;
  const deck = mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), lambert('#d8bb8c'));
  deck.scale.set(0.96, 1, 0.92);
  g.add(hull, deck);
  for (let i = 0; i < 8; i++) {
    const plank = mesh(new THREE.BoxGeometry(0.07, 0.02, 5), lambert('#b48d5c'), false);
    plank.position.set(-7.2 + i * 1.6, 0.02, 0);
    g.add(plank);
  }
  for (const s of [-1, 1]) {
    const rail = mesh(new THREE.BoxGeometry(11.6, 0.34, 0.2), lambert('#6f3a1b'));
    rail.position.set(-2.4, 0.16, s * 2.96);
    rail.rotation.y = s * -0.043;
    g.add(rail);
  }
  const mast = mesh(new THREE.CylinderGeometry(0.14, 0.2, 6.4, 8), lambert('#6b4a32'));
  mast.position.set(5.2, 3.2, 0);
  const boom = mesh(new THREE.CylinderGeometry(0.24, 0.24, 4, 8).rotateX(Math.PI / 2), lambert('#f5ead0'));
  boom.position.set(5.2, 5.4, 0);
  g.add(mast, boom);
  g.rotation.y = Math.PI;
  const out = new THREE.Group();
  out.add(g);
  return bake(out);
}

function netTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d')!;
  x.strokeStyle = '#ffffff';
  x.lineWidth = 5;
  for (const k of [0, 32, 64, 96, 128]) {
    x.moveTo(k, 0);
    x.lineTo(k, 128);
    x.moveTo(0, k);
    x.lineTo(128, k);
  }
  x.stroke();
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

const FISH = 34;
export function shoreView(calm: boolean): ShoreView {
  const g = new THREE.Group() as ShoreView;
  const { lake } = ZONES;
  const boat = fishingBoat();
  g.add(boat);

  /* the fire on the shore */
  const camp = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const s = mesh(new THREE.DodecahedronGeometry(0.24, 0), lambert(i % 2 ? '#8d8880' : '#a8a29e'));
    s.position.set(Math.cos(a) * 0.95, 0.12, Math.sin(a) * 0.95);
    camp.add(s);
  }
  for (let i = 0; i < 9; i++) {
    const e = mesh(new THREE.DodecahedronGeometry(0.2, 0), lambert('#3f1d12', { emissive: '#ea580c', emissiveIntensity: 0.4 + dot(i, 1) }), false);
    e.position.set((dot(i, 2) - 0.5) * 1.2, 0.12, (dot(i, 3) - 0.5) * 1.2);
    camp.add(e);
  }
  const fishMat = lambert('#94a3b8', { emissive: '#475569', emissiveIntensity: 0.35 });
  const fishShape = () => {
    const f = new THREE.Group();
    const body = mesh(new THREE.SphereGeometry(0.2, 10, 7), fishMat);
    body.scale.set(1.7, 0.75, 0.5);
    const tail = mesh(new THREE.ConeGeometry(0.15, 0.24, 4).rotateZ(-Math.PI / 2), fishMat);
    tail.position.x = -0.4;
    f.add(body, tail);
    return f;
  };
  for (let i = 0; i < 3; i++) {
    const f = fishShape();
    f.position.set(-0.4 + i * 0.4, 0.46, 0);
    f.rotation.y = Math.PI / 2;
    camp.add(f);
  }
  const cloth = mesh(new THREE.BoxGeometry(1.5, 0.05, 1), lambert('#f5ead0'));
  cloth.position.set(-0.2, 0.05, 1.9);
  camp.add(cloth);
  for (let i = 0; i < 4; i++) {
    const b = bread();
    b.position.set(-0.62 + i * 0.3, 0.2, 1.9 + (i % 2 ? 0.2 : -0.16));
    camp.add(b);
  }
  bake(camp);
  stand(camp, SHORE_FIRE);
  const fireGlow = late(glow('#fb923c', 4.4, 0.7));
  fireGlow.position.set(SHORE_FIRE[0], heightAt(...SHORE_FIRE) + 0.6, SHORE_FIRE[1]);
  g.add(camp, fireGlow);
  const light = warmLight(1.15);
  const LIGHT_AT: Point = [SHORE_FIRE[0] + 2, SHORE_FIRE[1] + 1.8];
  stand(light, LIGHT_AT);
  g.add(light);

  /* the net: thrown, full of fish in the water, and at last on the sand */
  const netMat = new THREE.MeshLambertMaterial({ map: netTexture(), color: '#f1e3c0', emissive: '#8a7a55', transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
  const net = new THREE.Mesh(new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), netMat);
  const ropes = [0, 1].map(() => {
    const r = mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 5).rotateX(Math.PI / 2), lambert('#e7d3a5', { emissive: '#6b5a33' }), false);
    g.add(r);
    return r;
  });
  const slack = new THREE.Color('#f1e3c0');
  const strained = new THREE.Color('#ef4444');
  const shoal = new THREE.InstancedMesh(new THREE.SphereGeometry(0.24, 8, 6).scale(1.8, 0.7, 0.55), fishMat, FISH);
  shoal.frustumCulled = false;
  g.add(late(net), late(shoal));
  const splash = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 30).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, depthWrite: false }));
    g.add(late(r));
    return r;
  });

  const people = new THREE.Group();
  const crew = [4, 1].map((look) => {
    const w = person(someone(look));
    people.add(w.o);
    return w;
  });
  g.add(people);

  let stage: ShoreStage = 'dock';
  let active = false;
  let thrown = 99;
  let side = 0;
  let inHand = 0;
  let shown = 0;
  let tight = 0;
  let bright = 0;
  const atSea = () => stage === 'night' || stage === 'called' || stage === 'full';
  g.setActive = (on) => {
    active = on;
    people.visible = on;
  };
  g.setStage = (s) => {
    stage = s;
    thrown = 99;
    if (s === 'dock') bright = 0;
    if (s === 'full') {
      thrown = 0;
      side = 1;
      inHand = shown = tight = 0;
    }
    if (atSea()) boat.position.set(lake.x, lake.y, lake.z);
    else boat.position.set(SHORE_DOCK[0] + 17, SEA_LEVEL + 1.2, SHORE_DOCK[1] + 1);
    boat.rotation.y = 0;
    crew.forEach((w, i) => {
      if (atSea()) {
        w.o.position.set(lake.x - 6 + i * 0.5, lake.y, lake.z + (i ? 1.25 : -1.25));
        w.o.rotation.y = i ? -0.5 : Math.PI + 0.5;
      } else if (s === 'dock') {
        stand(w.o, [SHORE_DOCK[0] - 1.5 + i * 2.6, SHORE_DOCK[1] + (i ? 3 : -2.8)]);
        face(w.o, [SHORE_DOCK[0] - 8, SHORE_DOCK[1]]);
      } else if (s === 'ashore') stand(w.o, [NET_SPOT[0] + 1 - i * 3, NET_SPOT[1] + 3 + i * 0.6]);
    });
  };
  g.cast = (s) => {
    side = s;
    thrown = 0;
  };
  g.haul = (done, k) => {
    inHand = done;
    tight = k;
  };
  g.setActive(false);
  g.setStage('dock');

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const pos = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  const from = new THREE.Vector3();
  /** The net in the water at (x, z), so wide, with ropes to the side of the boat. */
  const float = (x: number, z: number, y: number, wide: number, deep: number, rope: boolean) => {
    net.visible = true;
    net.position.set(x, y, z);
    net.scale.set(wide, deep, wide);
    ropes.forEach((r, i) => {
      r.visible = rope;
      if (!rope) return;
      from.set(SIDES[side][0] + (i ? 0.8 : -0.8), lake.y + 0.95, SIDES[side][1] + (side ? -0.8 : 0.8));
      pos.set(x + (i ? 0.7 : -0.7) * wide, y + 0.2, z + (side ? 0.5 : -0.5) * wide);
      r.position.copy(from).add(pos).multiplyScalar(0.5);
      r.scale.set(1, 1, from.distanceTo(pos));
      r.lookAt(pos);
    });
  };
  g.update = (t, dt) => {
    const sway = calm ? 0 : Math.sin(t * 1.1) * 0.09;
    if (!atSea()) boat.position.y = SEA_LEVEL + 1.2 + sway;
    // The light is there before anyone sees it; it stands out once the nets came up empty.
    const want = !active ? 0 : stage === 'dock' || stage === 'night' ? 0 : stage === 'called' ? 1.7 : stage === 'end' ? 1.25 : 1.1;
    bright = toward(bright, want, dt * 0.9);
    light.shine(bright, t);
    const lit = stage !== 'dock' && stage !== 'night' && (active || stage === 'end');
    camp.visible = lit;
    fireGlow.visible = lit;
    fireGlow.material.opacity = 0.62 + (calm ? 0 : Math.sin(t * 7) * 0.07 + Math.sin(t * 11.3) * 0.05);

    thrown += dt;
    net.visible = shoal.visible = false;
    for (const r of ropes) r.visible = false;
    const out = side ? -1 : 1;
    const [sx, sz] = SIDES[side];
    const flying = clamp(thrown / 0.7);
    let water: Point | null = null;
    if (stage === 'full') {
      shown = toward(shown, inHand, dt * 3);
      const near = shown / HEAVES;
      const z = sz + out * (1.6 + 6.4 * (1 - near) * ease(flying) + 1.4 * ease(flying));
      const lift = near * 0.9;
      const shake = calm ? 0 : Math.sin(t * 26) * 0.07 * Math.max(0, tight - 0.4);
      float(sx + shake, z, flying < 1 ? lake.y + 1.6 * Math.sin(Math.PI * flying) : SEA_LEVEL + 0.1 + lift, 0.5 + 1.75 * ease(flying), 0.6 + 0.5 * near, true);
      water = flying < 1 ? null : [sx, z];
      shoal.visible = thrown > 0.7;
      const many = Math.floor(FISH * clamp((thrown - 0.7) / 1.4));
      shoal.count = Math.max(1, many);
      for (let i = 0; i < many; i++) {
        const a = dot(i, 1) * 6.3 + t * (0.8 + dot(i, 2));
        const r = Math.sqrt(dot(i, 3)) * 1.8;
        const hop = Math.max(0, Math.sin(t * (2.2 + dot(i, 4) * 2) + i * 1.7)) * 0.75;
        e.set(0, -a, Math.sin(t * 5 + i) * 0.5);
        shoal.setMatrixAt(i, m.compose(pos.set(sx + Math.cos(a) * r, SEA_LEVEL + 0.1 + lift + hop, z + Math.sin(a) * r), q.setFromEuler(e), one));
      }
      shoal.instanceMatrix.needsUpdate = true;
    } else if (atSea() && thrown < 2.4) {
      // Out, down, and back with nothing in it.
      const back = clamp((thrown - 1.5) / 0.8);
      const reach = 1.4 + 5 * ease(flying) * (1 - ease(back));
      float(sx, sz + out * reach, flying < 1 ? lake.y + 0.8 + 1.5 * Math.sin(Math.PI * flying) : SEA_LEVEL + 0.15 + back, 0.4 + 1.7 * ease(flying) * (1 - 0.7 * back), 0.45, true);
      water = flying < 1 || back > 0.7 ? null : [sx, sz + out * reach];
    } else if (stage === 'ashore') {
      const [nx, nz] = [NET_SPOT[0] + 2.4, NET_SPOT[1] + 1];
      float(nx, nz, heightAt(nx, nz) + 0.05, 1.9, 0.8, false);
      shoal.visible = true;
      shoal.count = FISH;
      for (let i = 0; i < FISH; i++) {
        const a = dot(i, 1) * 6.3;
        const r = Math.sqrt(dot(i, 3)) * 1.6;
        const flap = calm ? 0 : Math.max(0, Math.sin(t * 6 + i * 2.1)) * 0.12;
        e.set(0, a * 2, 0);
        shoal.setMatrixAt(i, m.compose(pos.set(nx + Math.cos(a) * r, heightAt(nx, nz) + 0.2 + dot(i, 5) * (0.8 - r * 0.3) + flap, nz + Math.sin(a) * r), q.setFromEuler(e), one));
      }
      shoal.instanceMatrix.needsUpdate = true;
    }
    netMat.color.copy(slack).lerp(strained, stage === 'full' ? clamp((tight - 0.35) * 1.8) : 0);
    splash.forEach((r, i) => {
      r.visible = !!water;
      if (!water) return;
      const k = (t * 0.7 + i / 3) % 1;
      r.position.set(water[0], SEA_LEVEL + 0.1, water[1]);
      r.scale.setScalar(1.6 + k * 2.4);
      r.material.opacity = (1 - k) * 0.5;
    });

    if (!active) return;
    crew.forEach((w, i) => {
      if (stage === 'ashore') {
        w.move(t + i, 0, 1);
        face(w.o, NET_SPOT);
      } else if (stage === 'served' || stage === 'end') {
        const seat: Point = [SHORE_SEAT[0] + (i ? -0.6 : 3), SHORE_SEAT[1] + (i ? 3 : -1.6)];
        if (goTo(w, seat, t, dt, 5)) {
          face(w.o, SHORE_FIRE);
          w.move(t + i, 0, stage === 'end' ? 1 : 0);
        }
      } else w.move(t + i * 1.3, 0, stage === 'full' && (t * 0.5 + i * 0.5) % 1 < 0.4 ? 1 : 0);
    });
  };
  return g;
}

/* --------------------------------------------------- ears of barley */

export type FieldStage = 'wait' | 'glean' | 'thresh' | 'home' | 'end';
export interface RuthView extends THREE.Group {
  setActive(on: boolean): void;
  reset(done: boolean): void;
  setStage(s: FieldStage): void;
  /** Beaten so many times, 0…3. */
  beat(n: number): void;
  update(t: number, dt: number, now: { me: Point; glean: Glean }): void;
}

/** A basket carried in front, filling with ears. */
export function gleanBasket(): THREE.Group & { fill(k: number): void } {
  const g = new THREE.Group() as THREE.Group & { fill(k: number): void };
  const wall = mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.36, 14, 1, true), lambert('#b98a4b', { side: THREE.DoubleSide }));
  const floor = mesh(new THREE.CircleGeometry(0.33, 14).rotateX(-Math.PI / 2), lambert('#9a6f38'));
  floor.position.y = -0.16;
  const rim = mesh(new THREE.TorusGeometry(0.42, 0.04, 6, 18).rotateX(Math.PI / 2), lambert('#8a5f2c'));
  rim.position.y = 0.18;
  g.add(wall, floor, rim);
  bake(g);
  const load = new THREE.Group();
  for (let i = 0; i < 14; i++) {
    const s = mesh(new THREE.ConeGeometry(0.05, 0.62, 5), lambert(i % 2 ? '#e8b93a' : '#d9a62e'));
    const a = i * 2.4;
    s.position.set(Math.cos(a) * 0.2, 0.2, Math.sin(a) * 0.2);
    s.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5);
    load.add(s);
  }
  bake(load);
  g.add(load);
  g.fill = (k) => {
    load.visible = k > 0.01;
    load.scale.set(0.5 + 0.5 * k, 0.4 + 0.75 * k, 0.5 + 0.5 * k);
    load.position.y = -0.16 + 0.12 * k;
  };
  g.fill(0);
  g.position.set(0, 0.95, 0.62);
  return g;
}

/** The ground of the field, bent to the slope. */
function soil(): THREE.Mesh {
  const { x0, x1, z } = FIELD_ROWS;
  const [w, d] = [x1 - x0 + 5, z[4] - z[0] + 6];
  const geo = new THREE.PlaneGeometry(w, d, 28, 20).rotateX(-Math.PI / 2);
  const [cx, cz] = [(x0 + x1) / 2, (z[0] + z[4]) / 2];
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(cx + p.getX(i), cz + p.getZ(i)) + 0.1);
  geo.computeVertexNormals();
  // The campus paving lies just above the ground, and this just above the paving.
  const m = mesh(geo, lambert('#b9985a', { polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), false);
  m.position.set(cx, 0, cz);
  return m;
}

const LINES = 3;
const PER_LINE = 58;
const ROW_GAP = FIELD_ROWS.x1 - FIELD_ROWS.x0 + 5;
export function ruthView(): RuthView {
  const g = new THREE.Group() as RuthView;
  g.add(soil());

  /* standing barley, in the order it is cut */
  const { x0, x1, z: rows } = FIELD_ROWS;
  const stalks = rows.flatMap((z, r) =>
    Array.from({ length: PER_LINE * LINES }, (_, i) => {
      const x = x0 + ((Math.floor(i / LINES) + dot(i, r)) / PER_LINE) * (x1 - x0);
      return { x, z: z + ((i % LINES) - 1) * 1.35 + (dot(i, r + 7) - 0.5) * 0.7, s: r * ROW_GAP + (r % 2 ? x1 - x : x - x0), k: dot(i, r + 3) };
    }),
  ).sort((a, b) => a.s - b.s);
  const stems = new THREE.InstancedMesh(new THREE.ConeGeometry(0.1, 1, 5).translate(0, 0.5, 0), lambert('#d8b45a'), stalks.length);
  const heads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 6, 5).scale(1, 2.2, 1), lambert('#edc353'), stalks.length);
  stems.castShadow = heads.castShadow = true;
  g.add(stems, heads);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const pos = new THREE.Vector3();
  const size = new THREE.Vector3();
  const put = (i: number, cut: boolean) => {
    const { x, z, k } = stalks[i];
    const h = cut ? 0.16 : 1.15 + k * 0.35;
    e.set((k - 0.5) * 0.25, k * 6, (dot(i, 9) - 0.5) * 0.25);
    q.setFromEuler(e);
    pos.set(x, heightAt(x, z) + 0.04, z);
    stems.setMatrixAt(i, m.compose(pos, q, size.set(1, h, 1)));
    pos.add(new THREE.Vector3(0, h, 0).applyQuaternion(q));
    heads.setMatrixAt(i, m.compose(pos, q, size.setScalar(cut ? 0.001 : 1)));
  };
  let cut = -1;
  /** Everything up to `s` along the rows is stubble. Only what changed is written again. */
  const cutTo = (s: number) => {
    let n = cut < 0 ? 0 : cut;
    if (cut >= 0 && n < stalks.length && stalks[n].s < s) while (n < stalks.length && stalks[n].s < s) put(n++, true);
    else if (cut < 0) {
      stalks.forEach((c, i) => put(i, c.s < s));
      n = stalks.filter((c) => c.s < s).length;
    } else return;
    cut = n;
    stems.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
    if (!stems.boundingSphere) for (const im of [stems, heads]) im.computeBoundingSphere();
  };

  /* ears left lying */
  const ears = new THREE.InstancedMesh(new THREE.ConeGeometry(0.13, 1, 6).rotateX(Math.PI / 2), lambert('#ffd84d', { emissive: '#b7791f', emissiveIntensity: 0.55 }), EARS_KEPT * 3);
  ears.frustumCulled = false;
  g.add(ears);

  /* mat, flail beam and the heap of grain */
  const yard = new THREE.Group();
  const mat = mesh(new THREE.BoxGeometry(4.6, 0.08, 3), lambert('#cdb27a'));
  mat.position.y = 0.05;
  const log = mesh(new THREE.CylinderGeometry(0.28, 0.28, 2, 10).rotateZ(Math.PI / 2), lambert('#8a6748'));
  log.position.set(0, 0.34, -0.7);
  yard.add(mat, log);
  bake(yard);
  stand(yard, [THRESH[0], THRESH[1] - 2.2]);
  g.add(yard);
  const heap = mesh(new THREE.ConeGeometry(0.8, 0.8, 16).translate(0, 0.4, 0), lambert('#e3b341'));
  heap.position.set(THRESH[0] + 1.35, yard.position.y + 0.08, THRESH[1] - 1.7);
  g.add(heap);

  const people = new THREE.Group();
  const reapers = [0, 1, 4].map((look) => {
    const c = someone(look);
    people.add(c);
    return c;
  });
  const owner: Character = someone(5, 1.3);
  const hat = mesh(new THREE.ConeGeometry(1, 0.42, 20), lambert('#d8b45a'));
  hat.position.y = 0.62;
  owner.head.add(hat);
  people.add(owner);
  const naomi = someone(3, 1.15);
  people.add(naomi);

  let stage: FieldStage = 'wait';
  let since = 0;
  let beats = 0;
  let grain = 0;
  let stopped = 0;
  let last = 0;
  g.setActive = (on) => {
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.setStage = (s) => {
    stage = s;
    since = 0;
  };
  g.reset = (done) => {
    beats = done ? 3 : 0;
    grain = beats;
    last = 0;
    cut = -1;
    cutTo(done ? 9e9 : REAPED);
    ears.count = 0;
    stand(owner, [FOREMAN[0] + 1.8, FOREMAN[1] - 1.6]);
    owner.rotation.y = -1.2;
    stand(naomi, [NAOMI[0] + 0.6, NAOMI[1] - 1.7]);
    naomi.rotation.y = 0;
    g.setStage(done ? 'end' : 'wait');
  };
  g.beat = (n) => (beats = n);
  g.setActive(false);
  g.reset(false);

  const lap = lengthOf(FIELD);
  g.update = (t, dt, { me, glean }) => {
    since += dt;
    grain = toward(grain, beats, dt * 2);
    heap.visible = grain > 0.05;
    heap.scale.setScalar(0.4 + grain * 0.3);
    if (!people.parent) return;
    const { at, dir } = pointAt(FIELD, glean.s % lap);
    if (stage === 'glean') cutTo(glean.s);
    const going = stage === 'glean' && glean.s > last + 1e-4;
    last = glean.s;
    // Slow machines skip frames: only call it a stop after a moment.
    stopped = going ? 0 : stopped + dt;
    reapers.forEach((c, i) => {
      const off = (i - 1) * 1.5;
      const back = i === 1 ? 0 : 0.7;
      const p: Point = [at[0] - dir[1] * off - dir[0] * back, at[1] + dir[0] * off - dir[1] * back];
      // They step around her rather than through her.
      const d = Math.hypot(p[0] - me[0], p[1] - me[1]);
      if (d < 1.4 && d > 0.01) for (const k of [0, 1]) p[k] = me[k] + ((p[k] - me[k]) / d) * 1.4;
      stand(c, p);
      const working = stopped < 0.25;
      const look = working ? Math.atan2(dir[0], dir[1]) : Math.atan2(me[0] - p[0], me[1] - p[1]);
      c.rotation.order = 'YXZ';
      c.rotation.y += Math.atan2(Math.sin(look - c.rotation.y), Math.cos(look - c.rotation.y)) * Math.min(1, dt * 7);
      c.rotation.x = working ? 0.3 + Math.sin(t * 5 + i * 2) * 0.12 : 0;
      c.animate(t + i * 0.7, { speed: working && going ? 3.4 : 0, grounded: true, emote: 0, riding: false, landed: 9 });
    });
    let n = 0;
    for (const { at: [x, z], n: many, id } of stage === 'glean' ? glean.laid : []) {
      for (let k = 0; k < many; k++) {
        const a = id * 1.7 + k * 0.7;
        e.set(-0.25, a, 0);
        ears.setMatrixAt(n++, m.compose(pos.set(x + Math.cos(a) * 0.12 * many, heightAt(x, z) + 0.24 + k * 0.05, z + Math.sin(a) * 0.12 * many), q.setFromEuler(e), size.setScalar(many > 1 ? 1.25 : 1)));
      }
    }
    ears.count = n;
    ears.visible = n > 0;
    if (n) ears.instanceMatrix.needsUpdate = true;
    // The owner says a word to the reapers just before the handfuls begin.
    const word = stage === 'glean' && glean.s > PLENTY_FROM - 9 && glean.s < PLENTY_FROM + 5;
    const near = Math.hypot(me[0] - owner.position.x, me[1] - owner.position.z) < 7;
    const seen: Point = word || !near ? at : me;
    const turn = Math.atan2(seen[0] - owner.position.x, seen[1] - owner.position.z);
    owner.rotation.y += Math.atan2(Math.sin(turn - owner.rotation.y), Math.cos(turn - owner.rotation.y)) * Math.min(1, dt * 4);
    owner.animate(t, { speed: 0, grounded: true, emote: word || (stage === 'glean' && since < 2.4) ? 1 : 0, riding: false, landed: 9 });
    const wait = Math.atan2(me[0] - naomi.position.x, me[1] - naomi.position.z);
    naomi.rotation.y = wait;
    naomi.animate(t + 2, { speed: 0, grounded: true, emote: stage === 'end' ? 1 : 0, riding: false, landed: 9 });
  };
  return g;
}
