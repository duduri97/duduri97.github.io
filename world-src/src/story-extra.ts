/**
 * Scenes for the three extra stories: the crowd and the lantern procession under the zelkova
 * tree, the boat and the light on the night sea, and the ship, the great fish and the inside of
 * its belly. Procedural meshes only, like story-view.ts. The guest and the one on the water are
 * never drawn as a person, only as light.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { SEA_LEVEL, ZONES, heightAt } from './island';
import { VILLAGER_PALETTES, makeCharacter, type Character } from './characters';
import { glowTexture } from './hanok';
import { ease, handLantern, lambert, mesh } from './story-view';
import { BELLY_HEART, BELLY_LAMPS, BOAT_DOCK, BOUGHS, CITY, JONAH_PIER, NEIGHBOURS, SEA_BOAT, SEA_LIGHT, ZAC_GATE } from './story';

const idle = (c: Character, t: number, emote = 0, speed = 0) => c.animate(t, { speed, grounded: true, emote, riding: false, landed: 9 });
function villager(i: number): Character {
  const look = VILLAGER_PALETTES[i % 6];
  return makeCharacter(look.kind, look.palette);
}
export function glow(color: string, size: number, opacity = 1): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1);
  return s;
}

/** A rounded swell with a white crest, lit a little by itself so it reads at night. */
const swellMat = new THREE.MeshPhongMaterial({ color: '#3a7ba6', emissive: '#143a57', shininess: 70, specular: '#9fc7e6' });
const crestMat = new THREE.MeshLambertMaterial({ color: '#e0f2fe', emissive: '#5b7f97' });
export function swell(size: number): THREE.Group {
  const w = new THREE.Group();
  const body = mesh(new THREE.SphereGeometry(1, 16, 10), swellMat, false);
  body.scale.set(1.5 * size, 0.95 * size, 4.6 * size);
  const top = mesh(new THREE.SphereGeometry(1, 12, 6), crestMat, false);
  top.scale.set(0.34 * size, 0.13 * size, 2.3 * size);
  top.position.set(0.25 * size, 0.88 * size, 0);
  w.add(body, top);
  return w;
}

/* ---------------------------------------------------------- zacchaeus */

export type ZacStage = 'before' | 'passing' | 'stopped' | 'home';
export interface ZacchaeusView extends THREE.Group {
  /** People show only while the story is played; the table and the coins stay once it is done. */
  setActive(on: boolean): void;
  setStage(s: ZacStage): void;
  setRepaid(i: number, on: boolean): void;
  update(t: number, dt: number): void;
}

const LANE_Z = 606.6;
/** Steps on the tree, onlookers on the lane, a procession with lanterns, and the table at his gate. */
export function zacchaeusView(): ZacchaeusView {
  const g = new THREE.Group() as ZacchaeusView;
  const [tx, tz] = [13, 590];
  const ty = heightAt(tx, tz);
  const bark = lambert('#8a6748');
  for (const [x, y, z] of BOUGHS) {
    const dx = x - tx;
    const dz = z - tz;
    const len = Math.hypot(dx, dz) + 0.5;
    const limb = mesh(new THREE.CylinderGeometry(0.3, 0.42, len, 7).rotateX(Math.PI / 2).translate(0, 0, len / 2), bark);
    limb.position.set(tx, ty + y - 0.42, tz);
    limb.rotation.y = Math.atan2(dx, dz);
    const pad = mesh(new THREE.CylinderGeometry(0.75, 0.6, 0.24, 9), lambert('#a17c56'));
    pad.position.set(x, ty + y - 0.12, z);
    g.add(limb, pad);
  }
  bake(g);

  const people = new THREE.Group();
  const spots: [number, number][] = [...NEIGHBOURS.slice(0, 3), [14.3, 601.4], [22, 603.2], [NEIGHBOURS[3][0], NEIGHBOURS[3][1]]];
  const crowd = spots.map(([x, z], i) => {
    const c = villager(i);
    c.scale.setScalar(1.25);
    c.position.set(x, heightAt(x, z), z);
    people.add(c);
    return c;
  });
  const walkers = Array.from({ length: 6 }, (_, i) => {
    const c = villager(i + 2);
    const l = handLantern();
    l.position.set(0.35, 0.85, 0.2);
    c.add(l);
    people.add(c);
    return { c, stop: 9.5 + Math.floor(i / 2) * 5 + (i % 2) * 1.2, z: LANE_Z + (i % 2 ? 1.3 : -0.7) };
  });
  // The guest: only a warm light in the middle of the line.
  const guest = new THREE.Group();
  const core = glow('#fff3c4', 5.5);
  core.position.y = 2;
  const halo = glow('#fbbf24', 13, 0.45);
  halo.position.y = 2.2;
  guest.add(halo, core);
  people.add(guest);
  g.add(people);

  const table = new THREE.Group();
  const top = mesh(new THREE.BoxGeometry(2.6, 0.14, 1.1), lambert('#9a3412'));
  top.position.y = 0.5;
  table.add(top);
  for (const lx of [-1.1, 1.1]) {
    const leg = mesh(new THREE.BoxGeometry(0.16, 0.45, 0.9), lambert('#7c2d12'));
    leg.position.set(lx, 0.22, 0);
    table.add(leg);
  }
  for (let i = 0; i < 5; i++) {
    const b = mesh(new THREE.SphereGeometry(0.22, 10, 6), lambert(['#fef3c7', '#fecaca', '#bbf7d0', '#fde68a', '#fed7aa'][i]));
    b.scale.y = 0.5;
    b.position.set(-1 + i * 0.5, 0.64, i % 2 ? 0.2 : -0.2);
    table.add(b);
  }
  bake(table);
  table.position.set(ZAC_GATE[0], heightAt(...ZAC_GATE), ZAC_GATE[1] - 1.1);
  g.add(table);

  const coinMat = lambert('#eab308', { emissive: '#a16207', emissiveIntensity: 0.35 });
  const piles = NEIGHBOURS.map(([x, z]) => {
    const p = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const c = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.09, 14), coinMat);
      c.position.set((i % 2) * 0.12, 0.06 + i * 0.1, (i % 3) * 0.05);
      p.add(c);
    }
    bake(p, { key: 'coin-pile' });
    p.position.set(x + 0.7, heightAt(x, z), z + 0.5);
    p.visible = false;
    g.add(p);
    return p;
  });

  let stage: ZacStage = 'before';
  let k = 0;
  g.setActive = (on) => (people.visible = on);
  g.setRepaid = (i, on) => (piles[i].visible = on);
  g.setStage = (s) => {
    stage = s;
    if (s === 'before') k = 0;
    if (s === 'stopped' || s === 'home') k = 1;
    table.visible = s === 'home';
  };
  g.setActive(false);
  g.setStage('before');
  g.update = (t, dt) => {
    if (!people.visible) return;
    if (stage === 'passing') k = Math.min(1, k + dt / 9);
    const moving = stage === 'passing' && k < 1;
    walkers.forEach(({ c, stop, z }, i) => {
      const x = stop + (1 - k) * 48;
      c.visible = stage !== 'before';
      c.position.set(x, heightAt(x, z), z);
      c.rotation.y = moving ? -Math.PI / 2 : Math.PI;
      idle(c, t + i * 0.4, !moving && Math.sin(t * 0.8 + i) > 0.6 ? 1 : 0, moving ? 5 : 0);
    });
    guest.visible = stage !== 'before';
    const gx = stage === 'home' ? ZAC_GATE[0] + 1.8 : 17 + (1 - k) * 48;
    const gz = stage === 'home' ? ZAC_GATE[1] + 0.4 : LANE_Z;
    const s = 1 - Math.exp(-dt * 3);
    if (moving) guest.position.set(gx, heightAt(gx, gz), gz);
    else guest.position.lerp(new THREE.Vector3(gx, heightAt(gx, gz), gz), s);
    core.scale.setScalar(5.5 + Math.sin(t * 2.4) * 0.4);
    crowd.forEach((c, i) => {
      const paid = i < 3 ? piles[i].visible : i === 5 ? piles[3].visible : false;
      const watching = stage === 'before' || stage === 'passing';
      c.rotation.y = watching ? 0 : Math.PI;
      idle(c, t + i * 1.3, paid || (stage === 'passing' && Math.sin(t * 1.2 + i) > 0.5) ? 1 : 0);
    });
  };
  return g;
}

/* -------------------------------------------------- walking on water */

/** A wooden sailing boat, bow toward +x, waterline at y = 0. */
function sailBoat(color: string, scale = 1): THREE.Group {
  const b = new THREE.Group();
  const shape = new THREE.Shape();
  shape.moveTo(-3, 1.1);
  shape.quadraticCurveTo(0.5, 1.7, 4.2, 0);
  shape.quadraticCurveTo(0.5, -1.7, -3, -1.1);
  shape.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.1, bevelEnabled: false }).rotateX(-Math.PI / 2), lambert(color));
  hull.position.y = -0.35;
  const deck = mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), lambert('#e7d3b0'));
  deck.scale.set(0.88, 1, 0.8);
  deck.position.y = 0.77;
  const mast = mesh(new THREE.CylinderGeometry(0.1, 0.13, 6, 7), lambert('#6b4a32'));
  mast.position.set(0.2, 3.7, 0);
  const sail = mesh(new THREE.PlaneGeometry(2.6, 3.4, 6, 1), lambert('#fdf6e3', { side: THREE.DoubleSide }));
  const pos = sail.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, 0.45 * Math.cos((pos.getX(i) / 2.6) * Math.PI));
  sail.geometry.computeVertexNormals();
  sail.rotation.y = Math.PI / 2;
  sail.position.set(0.35, 4.3, 0);
  b.add(hull, deck, mast, sail);
  bake(b);
  b.scale.setScalar(scale);
  return b;
}

export interface WaterView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: 'shore' | 'sea' | 'calm'): void;
  /** Afterwards a lamp burns on the moored boat and its light lies on the water. */
  setLeft(on: boolean): void;
  /** `depth` is how far the walker has sunk (0…1); ripples spread where the feet touch. */
  update(t: number, dt: number, me: THREE.Vector3, depth: number): void;
}

/** The boat on the west shore, the same boat out at sea with two friends, the light and the waves. */
export function waterView(): WaterView {
  const g = new THREE.Group() as WaterView;
  const moored = sailBoat('#0e7490');
  moored.position.set(BOAT_DOCK[0] - 12, SEA_LEVEL, BOAT_DOCK[1] + 2);
  moored.rotation.y = Math.PI;
  g.add(moored);
  const left = new THREE.Group();
  const lantern = glow('#ffd27a', 7, 0.9);
  lantern.position.set(BOAT_DOCK[0] - 12, SEA_LEVEL + 3.6, BOAT_DOCK[1] + 2);
  left.add(lantern);
  // Longer steps of light the farther out they lie.
  const lane = Array.from({ length: 14 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1.8 + i * 0.16, 0.5).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.5, depthWrite: false }),
    );
    m.position.set(BOAT_DOCK[0] - 19 - i * 2.7, SEA_LEVEL + 0.07, BOAT_DOCK[1] + 2 + Math.sin(i * 2.3) * 0.9);
    m.renderOrder = 2;
    left.add(m);
    return m;
  });
  left.visible = false;
  g.add(left);

  const sea = new THREE.Group();
  const boat = sailBoat('#0e7490');
  boat.position.set(SEA_BOAT[0] + 5, SEA_LEVEL, SEA_BOAT[1]);
  boat.rotation.y = Math.PI;
  const friends = [0, 5].map((lk, i) => {
    const c = villager(lk);
    c.position.set(-1.4 + i * 2.6, 0.77, i ? 0.35 : -0.3);
    c.rotation.y = Math.PI / 2;
    c.scale.setScalar(0.85);
    boat.add(c);
    return c;
  });
  const lamp = handLantern();
  lamp.position.set(0.3, 0.9, 0.2);
  friends[1].add(lamp);
  sea.add(boat);

  const light = new THREE.Group();
  const core = glow('#ffffff', 8);
  const halo = glow('#fde68a', 17, 0.4);
  core.position.y = 3.4;
  halo.position.y = 5;
  // The same glow lying on the water, so the light does not end in a hard line at the surface.
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(22, 22).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#fff1c2', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  pool.position.y = 0.06;
  const pillar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 1.5, 9, 18, 1, true),
    new THREE.MeshBasicMaterial({ color: '#fff7d6', transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  pillar.position.y = 4.2;
  light.add(pool, halo, core, pillar);
  light.position.set(SEA_LIGHT[0] - 2.5, SEA_LEVEL, SEA_LIGHT[1]);
  sea.add(light);
  // The light's path on the water, from the boat to the light.
  const shimmer = Array.from({ length: 22 }, (_, i) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1.7, 0.5).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.5, depthWrite: false }),
    );
    m.position.set(SEA_LIGHT[0] + 3 + i * 2.8, SEA_LEVEL + 0.07, SEA_LIGHT[1] + Math.sin(i * 2.3) * 0.9);
    sea.add(m);
    return m;
  });
  // Rows of waves either side of the path; they flatten once the wind stops.
  const waves = Array.from({ length: 26 }, (_, i) => {
    const w = swell(0.9 + (i % 3) * 0.2);
    const side = i % 2 ? 1 : -1;
    w.position.set(-250 + (i % 13) * 7.2 + (i % 3), SEA_LEVEL, 668 + side * (8.5 + ((i * 7) % 5) * 4));
    sea.add(w);
    return w;
  });
  const rings = [0, 1].map(() => {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.9, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#e0f2fe', transparent: true, depthWrite: false }),
    );
    sea.add(r);
    return r;
  });
  // The sea is a see-through sheet sorted by its far-off centre, so it can be drawn over the light.
  sea.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.Material | undefined;
    if (m?.transparent) o.renderOrder = 2;
  });
  g.add(sea);

  let calm = 0;
  let want = 0;
  let out = false;
  g.setActive = (on) => {
    moored.visible = on && !out;
    sea.visible = on && out;
  };
  g.setStage = (s) => {
    out = s !== 'shore';
    want = s === 'calm' ? 1 : 0;
    if (s !== 'calm') calm = 0;
    g.setActive(true);
  };
  g.setStage('shore');
  g.setLeft = (on) => (left.visible = on);
  g.update = (t, dt, me, depth) => {
    if (left.visible) {
      lantern.scale.setScalar(7 + Math.sin(t * 2.1) * 0.4);
      lane.forEach((m, i) => (m.material.opacity = 0.3 + 0.25 * Math.sin(t * 2 - i * 0.7)));
    }
    moored.position.y = SEA_LEVEL + Math.sin(t * 1.2) * 0.1;
    if (!sea.visible) return;
    calm += (want - calm) * Math.min(1, dt * 1.2);
    const rough = 1 - 0.85 * calm;
    boat.position.y = SEA_LEVEL + Math.sin(t * 1.6) * 0.28 * rough;
    boat.rotation.x = Math.sin(t * 1.3) * 0.14 * rough;
    friends.forEach((c, i) => idle(c, t + i, calm > 0.5 ? 1 : 0));
    core.scale.setScalar(7.4 + Math.sin(t * 2) * 0.4);
    pillar.scale.x = pillar.scale.z = 1 + Math.sin(t * 1.7) * 0.07;
    shimmer.forEach((m, i) => {
      (m.material as THREE.MeshBasicMaterial).opacity = 0.22 + 0.3 * (0.5 + 0.5 * Math.sin(t * 3 - i * 0.7)) + calm * 0.2;
      m.scale.x = 0.7 + 0.4 * Math.sin(t * 2 + i);
    });
    waves.forEach((w, i) => {
      const up = 0.5 + 0.5 * Math.sin(t * 1.5 + i * 1.9);
      w.scale.y = Math.max(0.02, (0.25 + up * 1.15) * rough);
      w.position.y = SEA_LEVEL - 0.35 * (1 - up);
    });
    rings.forEach((r, i) => {
      const k = (t * 0.8 + i * 0.5) % 1;
      r.position.set(me.x, SEA_LEVEL + 0.09, me.z);
      r.scale.setScalar(0.7 + k * (1.6 + depth * 1.6));
      (r.material as THREE.MeshBasicMaterial).opacity = (1 - k) * (0.55 + depth * 0.4);
    });
  };
  return g;
}

/* -------------------------------------------------------------- jonah */

export type JonahStage = 'pier' | 'storm' | 'belly' | 'ashore' | 'city';
export interface JonahView extends THREE.Group {
  setActive(on: boolean): void;
  setStage(s: JonahStage): void;
  /** Afterwards the great fish swims off the pier, blowing now and then. */
  setLeft(on: boolean): void;
  setLamp(i: number, on: boolean): void;
  update(t: number, dt: number): void;
}

/** The great fish, head toward -x, with its mouth open; waterline at y = 0. */
function greatFish(): THREE.Group & { tail: THREE.Group } {
  const f = new THREE.Group() as THREE.Group & { tail: THREE.Group };
  const skin = lambert('#3f6f94');
  const pale = lambert('#dbe7ee');
  const body = mesh(new THREE.SphereGeometry(1, 26, 18), skin);
  body.scale.set(9.5, 4.6, 4.8);
  const belly = mesh(new THREE.SphereGeometry(1, 22, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), pale);
  belly.scale.set(9.2, 4.75, 4.6);
  belly.position.set(-0.4, 0.15, 0);
  // Mouth: a wide dark oval with a pale lip, right at the bow of the ship.
  const mouth = mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshBasicMaterial({ color: '#3b0d1c' }), false);
  mouth.scale.set(1.5, 2.1, 3);
  mouth.position.set(-8.3, 0.9, 0);
  const lip = mesh(new THREE.TorusGeometry(1, 0.13, 8, 30).rotateY(Math.PI / 2), pale, false);
  lip.scale.set(1, 2.3, 3.2);
  lip.position.set(-8.6, 0.9, 0);
  f.add(body, belly, mouth, lip);
  for (const s of [-1, 1]) {
    const white = mesh(new THREE.SphereGeometry(0.75, 14, 10), lambert('#ffffff'), false);
    white.position.set(-6.1, 2.7, s * 3.15);
    const black = mesh(new THREE.SphereGeometry(0.4, 12, 8), new THREE.MeshBasicMaterial({ color: '#111827' }), false);
    black.position.set(-6.55, 2.8, s * 3.6);
    const fin = mesh(new THREE.ConeGeometry(1.5, 4.4, 5), skin);
    fin.scale.z = 0.3;
    fin.position.set(-1.5, -0.2, s * 5.4);
    fin.rotation.x = s * 1.9;
    f.add(white, black, fin);
  }
  f.tail = new THREE.Group();
  bake(f);
  for (const s of [-1, 1]) {
    const fl = mesh(new THREE.ConeGeometry(1.6, 5.4, 5), skin);
    fl.scale.z = 0.35;
    fl.rotation.set(s * 0.95, 0, -0.95);
    fl.position.set(2, 1.4, s * 1.9);
    f.tail.add(fl);
  }
  bake(f.tail);
  f.tail.position.set(8.6, 0.8, 0);
  f.add(f.tail);
  return f;
}

/** The pier and ship, the storm with the great fish, its belly with three lamps, and the city folk. */
export function jonahView(): JonahView {
  const g = new THREE.Group() as JonahView;
  const pierBoat = sailBoat('#7c2d12', 1.15);
  pierBoat.position.set(JONAH_PIER[0] + 12.5, SEA_LEVEL, JONAH_PIER[1] + 2);
  g.add(pierBoat);

  // The ship at sea: a flat deck the walker stands on, so the hull itself does not rock.
  const { ship: sz, belly: bz } = ZONES;
  const ship = new THREE.Group();
  const wood = lambert('#8b5a34');
  const shape = new THREE.Shape();
  shape.moveTo(-8.4, 2.9);
  shape.lineTo(4, 3.3);
  shape.quadraticCurveTo(8, 2.6, 9.6, 0);
  shape.quadraticCurveTo(8, -2.6, 4, -3.3);
  shape.lineTo(-8.4, -2.9);
  shape.closePath();
  const hull = mesh(new THREE.ExtrudeGeometry(shape, { depth: 2.6, bevelEnabled: false }).rotateX(-Math.PI / 2), wood);
  hull.position.y = sz.y - 2.65;
  const deck = mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), lambert('#d9b98a'));
  deck.position.y = sz.y;
  ship.add(hull, deck);
  for (let i = 0; i < 9; i++) {
    const plank = mesh(new THREE.BoxGeometry(0.07, 0.02, 5.6), lambert('#b48d5c'), false);
    plank.position.set(-7.6 + i * 1.55, sz.y + 0.01, 0);
    ship.add(plank);
  }
  for (const s of [-1, 1]) {
    const rail = mesh(new THREE.BoxGeometry(12.4, 0.16, 0.16), wood);
    rail.position.set(-2.2, sz.y + 0.95, s * 3.05);
    rail.rotation.y = s * -0.03;
    ship.add(rail);
    for (let i = 0; i < 6; i++) {
      const post = mesh(new THREE.BoxGeometry(0.14, 0.95, 0.14), wood);
      post.position.set(-8.2 + i * 2.4, sz.y + 0.47, s * (2.9 + i * 0.07));
      ship.add(post);
    }
  }
  // The mast stands to one side, out of the way of the camera behind the walker.
  const mast = mesh(new THREE.CylinderGeometry(0.16, 0.22, 10, 8), lambert('#6b4a32'));
  mast.position.set(1.4, sz.y + 5, -2.5);
  const furled = mesh(new THREE.CylinderGeometry(0.3, 0.3, 4.6, 8).rotateZ(Math.PI / 2), lambert('#f5ead0'));
  furled.position.set(1.4, sz.y + 8.6, -2.5);
  ship.add(mast);
  bake(ship);
  ship.add(furled);
  const sailors = [2, 1].map((lk, i) => {
    const c = villager(lk);
    c.position.set(-5.2, sz.y, i ? 1.9 : -1.9);
    c.rotation.y = Math.PI / 2;
    ship.add(c);
    return c;
  });
  ship.position.set(sz.x, 0, sz.z);
  const fish = greatFish();
  const waves = Array.from({ length: 22 }, (_, i) => {
    const w = swell(1.4 + (i % 3) * 0.35);
    const a = (i / 22) * Math.PI * 2;
    const r = 15 + ((i * 5) % 4) * 6;
    w.position.set(sz.x + Math.cos(a) * r * 1.2, SEA_LEVEL, sz.z + Math.sin(a) * r);
    w.rotation.y = 0.3 * Math.sin(i);
    return w;
  });
  const storm = new THREE.Group();
  storm.add(ship, ...waves);
  g.add(storm, fish);

  // Inside the fish: a closed rosy hall with ribs. Emissive, so it looks the same day and night.
  const belly = new THREE.Group();
  const flesh = new THREE.MeshLambertMaterial({ color: '#8f3f58', emissive: '#4a1a2c', emissiveIntensity: 0.9, side: THREE.BackSide });
  const R = 9;
  const L = 36;
  const tube = mesh(new THREE.CylinderGeometry(R, R, L, 26, 1, true).rotateZ(Math.PI / 2), flesh, false);
  belly.add(tube);
  for (const s of [-1, 1]) {
    const cap = mesh(new THREE.SphereGeometry(R, 26, 16), flesh, false);
    cap.position.x = s * (L / 2);
    belly.add(cap);
  }
  // Each cap is a whole sphere; the half that would show inside the tube is cut away.
  belly.children.slice(1).forEach((c, i) => {
    const s = i ? 1 : -1;
    (c as THREE.Mesh).geometry.dispose();
    (c as THREE.Mesh).geometry = new THREE.SphereGeometry(R, 26, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(-s * (Math.PI / 2));
  });
  belly.name = 'belly';
  const lift = 4;
  belly.position.set(bz.x, bz.y + lift, bz.z);
  const inside = new THREE.Group();
  const rib = lambert('#e7c3b4', { emissive: '#5b3a35', emissiveIntensity: 0.8 });
  for (let i = 0; i < 7; i++) {
    const r = mesh(new THREE.TorusGeometry(R - 0.25, 0.32, 7, 34, Math.PI * 1.3).rotateZ(-Math.PI * 0.15).rotateY(Math.PI / 2), rib, false);
    r.position.set(-18 + i * 6, lift, 0);
    inside.add(r);
  }
  const floor = mesh(new THREE.PlaneGeometry(L + 13, 16.2).rotateX(-Math.PI / 2), lambert('#7a3349', { emissive: '#3b1523', emissiveIntensity: 0.9 }), false);
  floor.position.y = 0;
  inside.add(floor);
  for (let i = 0; i < 9; i++) {
    const p = mesh(new THREE.CircleGeometry(0.9 + (i % 3) * 0.5, 18).rotateX(-Math.PI / 2), new THREE.MeshPhongMaterial({ color: '#4a7fa0', emissive: '#16303f', shininess: 90, transparent: true, opacity: 0.75 }), false);
    p.position.set(-17 + i * 4.2, 0.02, Math.sin(i * 2.1) * 5.4);
    inside.add(p);
  }
  // Things the fish swallowed: a barrel, a broken oar, small fish in the puddles.
  const barrel = mesh(new THREE.CylinderGeometry(0.75, 0.75, 1.7, 12).rotateX(Math.PI / 2), lambert('#a16207', { emissive: '#3f2606', emissiveIntensity: 0.6 }));
  barrel.position.set(-9.5, 0.75, -5.4);
  const oar = mesh(new THREE.BoxGeometry(4, 0.12, 0.3), lambert('#d6b27a', { emissive: '#4a3820', emissiveIntensity: 0.6 }));
  oar.position.set(3.5, 0.12, 4.9);
  oar.rotation.y = 0.5;
  inside.add(barrel, oar);
  bake(inside);
  inside.position.set(bz.x, bz.y, bz.z);
  const lamps = BELLY_LAMPS.map(([x, z]) => {
    const side = z > bz.z ? 1 : -1;
    const l = new THREE.Group();
    const post = mesh(new THREE.CylinderGeometry(0.09, 0.12, 2.6, 7), lambert('#6b4a32', { emissive: '#2a1c12', emissiveIntensity: 0.8 }), false);
    post.position.y = 1.3;
    const off = lambert('#6b7280', { emissive: '#1f2937', emissiveIntensity: 0.6 });
    const on = lambert('#ef4444', { emissive: '#fb923c', emissiveIntensity: 1.3 });
    const shade = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.85, 12), off, false);
    shade.position.y = 2.7;
    const shine = glow('#ffb347', 9, 0.8);
    shine.position.y = 2.7;
    shine.visible = false;
    const pool = new THREE.Mesh(
      new THREE.CircleGeometry(4.2, 28).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#f59e0b', transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    pool.position.set(0, 0.05, -side * 0.9);
    pool.visible = false;
    l.add(post, shade, shine, pool);
    l.position.set(x - bz.x, 0, z - bz.z + side * 1.1);
    inside.add(l);
    return { shade, off, on, shine, pool };
  });
  const heart = new THREE.Group();
  const hCore = glow('#fff3c4', 4);
  const hHalo = glow('#fbbf24', 12, 0.5);
  heart.add(hHalo, hCore);
  heart.position.set(BELLY_HEART[0] - bz.x + 3, 2.4, 0);
  inside.add(heart);
  g.add(belly, inside);

  // City people who listen, and a signpost.
  const city = new THREE.Group();
  const folk = Array.from({ length: 5 }, (_, i) => {
    const c = villager(i + 1);
    const a = Math.PI * (0.62 + i * 0.19);
    const x = CITY[0] + Math.cos(a) * 4.6;
    const z = CITY[1] + Math.sin(a) * 2.9 * (i % 2 ? -1 : 1);
    c.position.set(x, heightAt(x, z), z);
    c.rotation.y = Math.atan2(CITY[0] - x, CITY[1] - z);
    city.add(c);
    return c;
  });
  g.add(city);

  // Drops blown up from the back of the fish, falling to both sides.
  const spout = new THREE.InstancedMesh(new THREE.SphereGeometry(0.3, 7, 5), lambert('#e0f2fe', { emissive: '#7dd3fc', emissiveIntensity: 0.4 }), 24);
  spout.frustumCulled = false;
  g.add(spout);
  const drop = new THREE.Matrix4();
  /** Its round off the pier, head first. */
  const swim = (t: number) => {
    const a = t * 0.16;
    fish.position.set(JONAH_PIER[0] + 44 + Math.cos(a) * 12, SEA_LEVEL - 0.7 + Math.sin(t * 0.8) * 0.5, JONAH_PIER[1] + Math.sin(a) * 24);
    // The head points to -x when it is not turned.
    fish.rotation.set(0, Math.atan2(Math.cos(a) * 24, Math.sin(a) * 12), 0);
    const blow = (t % 9) / 2.6;
    spout.visible = blow < 1;
    if (!spout.visible) return;
    for (let i = 0; i < spout.count; i++) {
      const k = Math.min(1, Math.max(0, blow * 1.5 - (i % 8) * 0.06));
      const turn = i * 2.4;
      const r = k * 2.2;
      const s = Math.sin(Math.PI * k);
      drop.makeScale(s, s, s).setPosition(fish.position.x + Math.cos(turn) * r, SEA_LEVEL + 4 + Math.sin(Math.PI * Math.min(1, k * 1.15)) * 5, fish.position.z + Math.sin(turn) * r);
      spout.setMatrixAt(i, drop);
    }
    spout.instanceMatrix.needsUpdate = true;
  };

  let stage: JonahStage = 'pier';
  let active = false;
  let left = false;
  let rise = 0;
  const apply = () => {
    pierBoat.visible = active && stage === 'pier';
    storm.visible = active && stage === 'storm';
    fish.visible = active ? stage === 'storm' || stage === 'ashore' : left;
    spout.visible = false;
    belly.visible = inside.visible = active && stage === 'belly';
    city.visible = active && (stage === 'ashore' || stage === 'city');
  };
  g.setActive = (on) => {
    active = on;
    apply();
  };
  g.setStage = (s) => {
    stage = s;
    rise = 0;
    if (s === 'pier' || s === 'storm') lamps.forEach((_, i) => g.setLamp(i, false));
    apply();
  };
  g.setLeft = (on) => {
    left = on;
    apply();
  };
  g.setLamp = (i, on) => {
    const l = lamps[i];
    l.shade.material = on ? l.on : l.off;
    l.shine.visible = l.pool.visible = on;
  };
  g.setActive(false);
  g.update = (t, dt) => {
    if (!active && left) {
      swim(t);
      fish.tail.rotation.z = Math.sin(t * 2) * 0.25;
    }
    if (!active) return;
    if (stage === 'pier') pierBoat.position.y = SEA_LEVEL + Math.sin(t * 1.2) * 0.12;
    if (stage === 'storm') {
      rise = Math.min(1, rise + dt / 3.5);
      fish.position.set(sz.x + 20, SEA_LEVEL - 6 * (1 - ease(rise)) + 0.6 + Math.sin(t * 1.1) * 0.35, sz.z);
      fish.rotation.set(0, 0, 0);
      furled.rotation.z = Math.sin(t * 2.3) * 0.08;
      sailors.forEach((c, i) => idle(c, t + i * 0.7, 1));
      waves.forEach((w, i) => {
        const up = 0.5 + 0.5 * Math.sin(t * 1.9 + i * 2.1);
        w.scale.y = 0.3 + up * 1.1;
        w.position.y = SEA_LEVEL - 0.5 * (1 - up);
      });
    }
    if (stage === 'ashore') {
      // Swims off along the shore after setting the walker down.
      rise = Math.min(1, rise + dt / 14);
      fish.position.set(JONAH_PIER[0] + 26 + rise * 60, SEA_LEVEL + 0.3 - rise * 5 + Math.sin(t * 1.4) * 0.3, JONAH_PIER[1] - 4);
      fish.rotation.y = Math.min(1, rise * 5) * Math.PI;
    }
    fish.tail.rotation.z = Math.sin(t * 2) * 0.25;
    if (belly.visible) {
      const b = 1 + Math.sin(t * 1.3) * 0.015;
      belly.scale.set(1, b, b);
      hCore.scale.setScalar(4 + Math.sin(t * 2.6) * 0.6);
      lamps.forEach((l, i) => l.shine.visible && l.shine.scale.setScalar(9 + Math.sin(t * 5 + i * 2) * 0.5));
    }
    if (city.visible) folk.forEach((c, i) => idle(c, t + i * 0.9, stage === 'city' || Math.sin(t * 0.7 + i) > 0.7 ? 1 : 0));
  };
  return g;
}
