/**
 * Scenes for the second half of the story journey: the seven days at the campus fountain, the ark
 * with its pairs and the rainbow over the bridge, the wedding by the pond, and the Samaritan's
 * donkey and the inn by the village gate. Procedural meshes only, like story-view.ts.
 */
import { tr } from './lang';
import * as THREE from 'three';
import { bake } from './batch';
import { SEA_LEVEL, WALKS, heightAt } from './island';
import { VILLAGER_PALETTES, makeCharacter, type Character, type Palette } from './characters';
import { glowTexture, roofGeometry } from './hanok';
import { ARK_KINDS, animal, animalPair, type Animal, type AnimalKind } from './animals';
import { ease, lambert, mesh } from './story-view';
import { ARK, CANA_JARS, CANA_STEWARD, CANA_TABLE, INN_HOST, NOAH_ANIMALS, TRAVELLER } from './story';

type Point = [number, number];
const idle = (c: Character, t: number, emote = 0, speed = 0) => c.animate(t, { speed, grounded: true, emote, riding: false, landed: 9 });

function glow(color: string, size: number): THREE.Sprite {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1);
  return s;
}

function labelTexture(text: string, bg: string, fg: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 128, 256);
  g.strokeStyle = '#b91c1c';
  g.lineWidth = 12;
  g.strokeRect(6, 6, 116, 244);
  g.fillStyle = fg;
  g.font = 'bold 76px "Pretendard", "Malgun Gothic", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  [...text].forEach((ch, i, a) => g.fillText(ch, 64, 128 + (i - (a.length - 1) / 2) * 92));
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ----------------------------------------------------------- creation */

export interface CreationView extends THREE.Group {
  /** Shows days 1..n; newly shown ones grow in. */
  setDay(n: number, instant?: boolean): void;
  update(t: number): void;
}

/** The seven days around the plaza fountain: light, sky and water, plants, sun and moon, fish and birds, animals, rest. */
export function creationView(): CreationView {
  const g = new THREE.Group() as CreationView;
  const y0 = heightAt(0, 0);
  const days: THREE.Group[] = [];
  const day = () => {
    const d = new THREE.Group();
    d.visible = false;
    days.push(d);
    g.add(d);
    return d;
  };
  const place = (d: THREE.Group, o: THREE.Object3D, x: number, y: number, z: number, s = 1) => {
    o.position.set(x, y, z);
    o.userData.s = s;
    o.scale.setScalar(s);
    d.add(o);
    return o;
  };

  // 1. Light.
  const d1 = day();
  const light = new THREE.Group();
  light.add(glow('#fff7d6', 9), mesh(new THREE.SphereGeometry(0.55, 16, 12), new THREE.MeshBasicMaterial({ color: '#fffbeb' }), false));
  place(d1, light, 0, y0 + 9, 0);

  // 2. Sky and water: clouds overhead, a spout of water from the fountain.
  const d2 = day();
  const clouds = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const c = new THREE.Group();
    for (const [x, y, z, r] of [[0, 0, 0, 1.3], [1.2, -0.2, 0.2, 0.95], [-1.2, -0.25, -0.1, 0.9], [0.3, 0.5, -0.4, 0.85]] as const) {
      const p = mesh(new THREE.SphereGeometry(r, 12, 9), lambert('#ffffff', { emissive: '#e0f2fe', emissiveIntensity: 0.35 }), false);
      p.position.set(x, y, z);
      c.add(p);
    }
    c.position.set(Math.cos(a) * 9, 0, Math.sin(a) * 9);
    clouds.add(c);
  }
  bake(clouds);
  place(d2, clouds, 0, y0 + 12.5, 0);
  const spout = mesh(
    new THREE.CylinderGeometry(0.25, 1.3, 3.6, 18, 1, true),
    new THREE.MeshLambertMaterial({ color: '#7dd3fc', transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
    false,
  );
  place(d2, spout, 0, y0 + 2.6, 0);

  // 3. Land and plants: a ring of young trees and flowers just inside the plaza edge (paths kept clear).
  const d3 = day();
  // Where the footpaths leave the plaza.
  const doors = WALKS.filter(({ pts }) => pts[0][0] === 0 && pts[0][1] === 0).map(({ pts }) => Math.atan2(pts[1][1], pts[1][0]));
  const clear = (a: number) => doors.some((d) => Math.abs(Math.atan2(Math.sin(a - d), Math.cos(a - d))) < 0.22) || Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2))) < 0.2;
  const flowerColors = ['#f472b6', '#facc15', '#a78bfa', '#fb7185', '#ffffff', '#fb923c'];
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    if (clear(a)) continue;
    const r = i % 3 === 0 ? 14.6 : 13.4 + (i % 2) * 0.9;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const o = new THREE.Group();
    if (i % 3 === 0) {
      const trunk = mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.2, 6), lambert('#8b5e34'));
      trunk.position.y = 0.6;
      const crown = mesh(new THREE.SphereGeometry(0.85, 10, 8), lambert(i % 2 ? '#4ade80' : '#22c55e'));
      crown.position.y = 1.6;
      o.add(trunk, crown);
    } else {
      const stem = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 4), lambert('#16a34a'), false);
      stem.position.y = 0.25;
      const bloom = mesh(new THREE.SphereGeometry(0.2, 8, 6), lambert(flowerColors[i % flowerColors.length]), false);
      bloom.position.y = 0.55;
      o.add(stem, bloom);
    }
    bake(o, { key: `day3|${i % 3 === 0 ? `tree${i % 2}` : `flower${i % flowerColors.length}`}` });
    place(d3, o, x, heightAt(x, z), z, i % 3 === 0 ? 1 : 1.3);
  }

  // 4. Sun and moon, wheeling over the fountain.
  const d4 = day();
  const sky = new THREE.Group();
  const sun = new THREE.Group();
  sun.add(mesh(new THREE.SphereGeometry(1.2, 16, 12), new THREE.MeshBasicMaterial({ color: '#fbbf24' }), false), glow('#fde68a', 6));
  sun.position.x = 7;
  const moon = new THREE.Group();
  moon.add(mesh(new THREE.SphereGeometry(0.85, 16, 12), new THREE.MeshBasicMaterial({ color: '#e0e7ff' }), false), glow('#c7d2fe', 3.5));
  moon.position.x = -7;
  sky.add(sun, moon);
  place(d4, sky, 0, y0 + 14, 0);

  // 5. Fish leaping in the fountain, birds circling above.
  const d5 = day();
  const fish: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const f = mesh(new THREE.ConeGeometry(0.22, 0.8, 6).rotateZ(-Math.PI / 2), lambert(['#f97316', '#38bdf8', '#facc15'][i]));
    place(d5, f, 0, y0 + 1, 0);
    fish.push(f);
  }
  const birds: THREE.Group[] = [];
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Group();
    b.add(mesh(new THREE.SphereGeometry(0.22, 8, 6), lambert('#fafaf9'), false));
    for (const sx of [-1, 1]) {
      const w = mesh(new THREE.BoxGeometry(0.6, 0.04, 0.26), lambert('#f5f5f4'), false);
      w.position.x = sx * 0.35;
      b.add(w);
    }
    place(d5, b, 0, y0 + 8, 0);
    birds.push(b);
  }

  // 6. Animals around the fountain (leaving the walker's side open).
  const d6 = day();
  const beasts: Animal[] = [];
  const kinds: AnimalKind[] = ['cow', 'sheep', 'rabbit', 'deer', 'dog', 'hen', 'duck', 'donkey'];
  kinds.forEach((k, i) => {
    const a = -Math.PI / 2 + 0.75 + (i / (kinds.length - 1)) * (Math.PI * 2 - 1.5);
    const x = Math.cos(a) * 7.6;
    const z = Math.sin(a) * 7.6;
    const an = animal(k);
    an.rotation.y = Math.atan2(-x, -z) + Math.PI;
    place(d6, an, x, heightAt(x, z), z, an.scale.x);
    beasts.push(an);
  });

  // 7. Rest: a soft golden ring of light on the plaza.
  const d7 = day();
  const ring = mesh(
    new THREE.RingGeometry(5.4, 6.2, 48).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#fcd34d', transparent: true, opacity: 0.5, depthWrite: false }),
    false,
  );
  place(d7, ring, 0, y0 + 0.06, 0);

  const born = new Array<number>(7).fill(-99);
  let now = 0;
  g.setDay = (n, instant = false) => {
    days.forEach((d, i) => {
      const on = i < n;
      if (on && !d.visible) born[i] = instant ? -99 : now;
      d.visible = on;
    });
    light.visible = n < 4; // the first light gives way to the sun
  };
  g.update = (t) => {
    now = t;
    days.forEach((d, i) => {
      if (!d.visible) return;
      const k = ease(Math.min(1, (t - born[i]) / 1.4));
      d.children.forEach((o, j) => o.scale.setScalar(Math.max(0.001, (o.userData.s ?? 1) * ease(Math.min(1, Math.max(0, k * 1.6 - (j / Math.max(1, d.children.length)) * 0.6))))));
    });
    clouds.rotation.y = t * 0.05;
    spout.scale.y = (spout.userData.s ?? 1) * (0.9 + Math.sin(t * 5) * 0.08) * Math.min(1, spout.scale.x);
    sky.rotation.z = t * 0.25;
    fish.forEach((f, i) => {
      const p = ((t * 0.45 + i / 3) % 1) * Math.PI;
      const a = i * 2.1 + Math.floor(t * 0.45 + i / 3) * 1.3;
      f.position.set(Math.cos(a) * (Math.cos(p) * 2.4), y0 + 0.9 + Math.sin(p) * 1.6, Math.sin(a) * (Math.cos(p) * 2.4));
      f.rotation.set(0, -a, Math.cos(p) * 0.9);
    });
    birds.forEach((b, i) => {
      const a = t * 0.5 + (i / birds.length) * Math.PI * 2;
      b.position.set(Math.cos(a) * 10, y0 + 8 + Math.sin(t + i) * 0.6, Math.sin(a) * 10);
      b.rotation.y = -a;
      b.children[1].rotation.z = Math.sin(t * 10 + i) * 0.5;
      b.children[2].rotation.z = -Math.sin(t * 10 + i) * 0.5;
    });
    beasts.forEach((b) => b.animate(t, 0));
    (ring.material as THREE.MeshBasicMaterial).opacity = 0.35 + Math.sin(t * 1.5) * 0.15;
  };
  g.setDay(0);
  return g;
}

/* --------------------------------------------------------------- noah */

export interface NoahView extends THREE.Group {
  pairs: (THREE.Group & { animals: Animal[] })[];
  /** Where each pair rests on the ark's deck. */
  deck(i: number): THREE.Vector3;
  setRain(on: boolean): void;
  setRainbow(on: boolean, instant?: boolean): void;
  /** Puts a pair back in its field (or aboard). */
  resetPair(i: number, aboard: boolean): void;
  update(t: number, dt: number, around: THREE.Vector3): void;
}

/** A big wooden ark moored west of the bridge, seven pairs in the fields, rain, a rainbow and a dove. */
export function noahView(): NoahView {
  const g = new THREE.Group() as NoahView;
  const [ax, az] = ARK;
  const ark = new THREE.Group();
  const wood = lambert('#7c4a26');
  const lower = mesh(new THREE.BoxGeometry(20, 1.4, 6.4), lambert('#5b3418'));
  lower.position.y = 0.4;
  const upper = mesh(new THREE.BoxGeometry(22, 1.6, 7.6), wood);
  upper.position.y = 1.9;
  const rail = mesh(new THREE.BoxGeometry(22.2, 0.35, 7.8), lambert('#a16207'));
  rail.position.y = 2.85;
  const cabin = mesh(new THREE.BoxGeometry(11, 2.6, 3.6), lambert('#b45309'));
  cabin.position.set(0, 4.1, 1.6);
  const roof = mesh(roofGeometry(6.6, 2.6, 1.6), lambert('#57534e', { side: THREE.DoubleSide }));
  roof.position.set(0, 5.4, 1.6);
  const win = mesh(new THREE.BoxGeometry(8, 0.7, 0.05), lambert('#292524'), false);
  win.position.set(0, 4.4, -0.22);
  ark.add(lower, upper, rail, cabin, roof, win);
  bake(ark);
  ark.position.set(ax, SEA_LEVEL - 0.3, az);
  g.add(ark);
  const deckY = SEA_LEVEL - 0.3 + 2.7;
  // A ramp from the shore up to the deck.
  const shoreZ = az - 17;
  const shoreY = heightAt(ax, shoreZ);
  const len = Math.hypot(az - 3.8 - shoreZ, deckY - shoreY);
  const ramp = mesh(new THREE.BoxGeometry(2.6, 0.2, len), lambert('#a16207'));
  ramp.position.set(ax, (deckY + shoreY) / 2, (az - 3.8 + shoreZ) / 2);
  ramp.rotation.x = -Math.atan2(deckY - shoreY, az - 3.8 - shoreZ);
  g.add(ramp);

  g.pairs = ARK_KINDS.map((k: AnimalKind) => animalPair(k));
  g.add(...g.pairs);
  g.deck = (i) => new THREE.Vector3(ax - 8.4 + i * 2.8, deckY, az - 1.8);
  g.resetPair = (i, aboard) => {
    const p = g.pairs[i];
    if (aboard) {
      p.position.copy(g.deck(i));
      p.rotation.y = Math.PI;
    } else {
      const [x, z] = NOAH_ANIMALS[i];
      p.position.set(x, heightAt(x, z), z);
      p.rotation.y = i * 1.3;
    }
  };
  g.pairs.forEach((_, i) => g.resetPair(i, false));

  // Rain: short streaks falling in a box that follows the walker.
  const N = 900;
  const pos = new Float32Array(N * 6);
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  for (let i = 0; i < N; i++) {
    const x = rnd(-35, 35), y = rnd(0, 30), z = rnd(-35, 35);
    pos.set([x, y, z, x + 0.05, y - 0.9, z], i * 6);
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const rain = new THREE.LineSegments(rainGeo, new THREE.LineBasicMaterial({ color: '#c7d2fe', transparent: true, opacity: 0.55 }));
  rain.frustumCulled = false;
  rain.visible = false;
  g.add(rain);

  // Rainbow over the bridge, seen from the city shore.
  const rainbow = new THREE.Group();
  const bands = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];
  const bandMats = bands.map((c) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, fog: false }));
  bands.forEach((_, i) => {
    const b = new THREE.Mesh(new THREE.TorusGeometry(62 - i * 1.5, 0.75, 6, 96, Math.PI), bandMats[i]);
    rainbow.add(b);
  });
  rainbow.position.set(0, SEA_LEVEL - 8, 500);
  rainbow.visible = false;
  g.add(rainbow);
  let rainbowAt = -99;

  const dove = new THREE.Group();
  dove.add(mesh(new THREE.SphereGeometry(0.35, 10, 8), lambert('#ffffff'), false));
  const twig = mesh(new THREE.BoxGeometry(0.05, 0.05, 0.5), lambert('#65a30d'), false);
  twig.position.set(0, -0.05, 0.45);
  dove.add(twig);
  for (const sx of [-1, 1]) {
    const w = mesh(new THREE.BoxGeometry(0.9, 0.05, 0.35), lambert('#fafaf9'), false);
    w.position.x = sx * 0.5;
    dove.add(w);
  }
  dove.visible = false;
  g.add(dove);

  let now = 0;
  g.setRain = (on) => (rain.visible = on);
  g.setRainbow = (on, instant = false) => {
    rainbow.visible = dove.visible = on;
    rainbowAt = instant ? -99 : now;
  };
  g.update = (t, dt, around) => {
    now = t;
    ark.rotation.z = Math.sin(t * 0.6) * 0.012;
    ark.position.y = SEA_LEVEL - 0.3 + Math.sin(t * 0.8) * 0.06;
    if (rain.visible) {
      rain.position.set(around.x, around.y - 6, around.z);
      const a = rainGeo.attributes.position as THREE.BufferAttribute;
      const arr = a.array as Float32Array;
      const fall = 26 * Math.min(dt, 0.1);
      for (let i = 0; i < N; i++) {
        let y = arr[i * 6 + 1] - fall;
        if (y < 0) y += 30;
        arr[i * 6 + 1] = y;
        arr[i * 6 + 4] = y - 0.9;
      }
      a.needsUpdate = true;
    }
    if (rainbow.visible) {
      const k = ease(Math.min(1, (t - rainbowAt) / 3));
      bandMats.forEach((m) => (m.opacity = 0.42 * k));
      const a = t * 0.6;
      dove.position.set(ax + Math.cos(a) * 7, deckY + 7 + Math.sin(t * 1.3) * 0.5, az + Math.sin(a) * 7);
      dove.rotation.y = -a;
      dove.children[2].rotation.z = Math.sin(t * 9) * 0.5;
      dove.children[3].rotation.z = -Math.sin(t * 9) * 0.5;
    }
  };
  return g;
}

/* --------------------------------------------------------------- cana */

export interface CanaView extends THREE.Group {
  setFilled(i: number, on: boolean): void;
  setWine(on: boolean): void;
  setFeast(on: boolean): void;
  update(t: number): void;
}

function stoneJar(): THREE.Group & { surface: THREE.Mesh } {
  const pts = [
    [0, 0], [0.38, 0], [0.55, 0.25], [0.62, 0.7], [0.55, 1.15], [0.4, 1.35], [0.44, 1.48], [0.4, 1.5],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const j = new THREE.Group() as THREE.Group & { surface: THREE.Mesh };
  j.add(mesh(new THREE.LatheGeometry(pts, 16), lambert('#a8a29e')));
  const band = mesh(new THREE.TorusGeometry(0.6, 0.04, 6, 18).rotateX(Math.PI / 2), lambert('#78716c'), false);
  band.position.y = 0.85;
  j.add(band);
  bake(j, { key: 'stone-jar' });
  j.surface = mesh(new THREE.CircleGeometry(0.38, 16).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#60a5fa' }), false);
  j.surface.position.y = 1.4;
  j.surface.visible = false;
  j.add(j.surface);
  return j;
}

export function waterBucket(): THREE.Group {
  const b = new THREE.Group();
  b.add(mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.4, 10), lambert('#92400e')));
  const water = mesh(new THREE.CircleGeometry(0.25, 10).rotateX(-Math.PI / 2), lambert('#60a5fa'), false);
  water.position.y = 0.17;
  const handle = mesh(new THREE.TorusGeometry(0.27, 0.02, 4, 12, Math.PI), lambert('#57534e'), false);
  handle.position.y = 0.2;
  b.add(water, handle);
  return bake(b, { key: 'bucket' });
}

export function wineCup(): THREE.Group {
  const c = new THREE.Group();
  c.add(mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.2, 10), lambert('#f5f5f4')));
  const wine = mesh(new THREE.CircleGeometry(0.12, 10).rotateX(-Math.PI / 2), lambert('#9f1239'), false);
  wine.position.y = 0.09;
  c.add(wine);
  return bake(c, { key: 'cup' });
}

/** Six stone jars by the pond, a wedding table with the couple, and the one who runs the feast. */
export function canaView(): CanaView {
  const g = new THREE.Group() as CanaView;
  const jars = CANA_JARS.map(([x, z]) => {
    const j = stoneJar();
    j.position.set(x, heightAt(x, z), z + 1);
    g.add(j);
    return j;
  });
  const water = new THREE.MeshLambertMaterial({ color: '#60a5fa' });
  const wine = new THREE.MeshLambertMaterial({ color: '#881337' });
  jars.forEach((j) => (j.surface.material = water));

  const [tx, tz] = CANA_TABLE;
  const ty = heightAt(tx, tz);
  const table = new THREE.Group();
  for (const [x, c] of [[-1.1, '#dc2626'], [1.1, '#1d4ed8']] as const) {
    const cloth = mesh(new THREE.BoxGeometry(2.2, 0.7, 1.4), lambert(c));
    cloth.position.set(x, 0.35, 0);
    table.add(cloth);
  }
  const top = mesh(new THREE.BoxGeometry(4.6, 0.12, 1.6), lambert('#7c2d12'));
  top.position.y = 0.76;
  table.add(top);
  for (const [x, c] of [[-1.9, '#ef4444'], [1.9, '#3b82f6']] as const) {
    const candle = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 8), lambert(c), false);
    candle.position.set(x, 1.12, -0.4);
    const flame = glow('#fdba74', 0.9);
    flame.position.set(x, 1.55, -0.4);
    table.add(candle, flame);
  }
  const feast = new THREE.Group();
  const foods = ['#b91c1c', '#fbbf24', '#fef3c7', '#16a34a', '#f97316'];
  for (let i = 0; i < 5; i++) {
    const plate = mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.18, 10), lambert('#f5f5f4'));
    plate.position.set(-1.4 + i * 0.7, 0.92, 0.15);
    const heap = mesh(new THREE.ConeGeometry(0.22, 0.35, 8), lambert(foods[i]));
    heap.position.set(-1.4 + i * 0.7, 1.15, 0.15);
    feast.add(plate, heap);
  }
  for (const x of [-0.5, 0.5]) {
    const cup = wineCup();
    cup.position.set(x, 0.92, -0.35);
    feast.add(cup);
  }
  bake(table);
  bake(feast);
  feast.visible = false;
  table.add(feast);
  table.position.set(tx, ty, tz);
  g.add(table);

  const bridePal: Palette = { top: '#15803d', bottom: '#dc2626', accent: '#facc15', skin: '#f6d7bf', hair: '#1f2937' };
  const groomPal: Palette = { top: '#1e40af', bottom: '#1e3a8a', accent: '#f59e0b', skin: '#f1cfb1', hair: '#111827' };
  const bride = makeCharacter('hanbok', bridePal);
  const groom = makeCharacter('hanbok', groomPal);
  bride.position.set(tx - 0.9, ty, tz - 1.6);
  groom.position.set(tx + 0.9, ty, tz - 1.6);
  const cheek = (c: Character) => {
    for (const sx of [-1, 1]) {
      const dot = mesh(new THREE.CircleGeometry(0.09, 10), new THREE.MeshBasicMaterial({ color: '#ef4444' }), false);
      dot.position.set(sx * 0.2, 0.05, 0.43);
      c.head.add(dot);
    }
  };
  cheek(bride);
  const guests = [2, 5, 7].map((look, i) => {
    const p = VILLAGER_PALETTES[look % VILLAGER_PALETTES.length];
    const c = makeCharacter(p.kind, p.palette);
    c.position.set(tx - 3.4 + i * 3.4 + (i === 1 ? 0 : 0), ty, tz + (i === 1 ? -3.2 : 1.6));
    c.rotation.y = i === 1 ? 0 : Math.PI;
    if (i !== 1) c.position.x = tx + (i === 0 ? -3.2 : 3.2);
    return c;
  });
  const stewardLook = VILLAGER_PALETTES[3 % VILLAGER_PALETTES.length];
  const steward = makeCharacter(stewardLook.kind, stewardLook.palette);
  steward.position.set(CANA_STEWARD[0] + 0.8, heightAt(...CANA_STEWARD), CANA_STEWARD[1]);
  steward.rotation.y = -Math.PI / 2;
  g.add(bride, groom, steward, ...guests);

  let feasting = false;
  g.setFilled = (i, on) => (jars[i].surface.visible = on);
  g.setWine = (on) => jars.forEach((j) => (j.surface.material = on ? wine : water));
  g.setFeast = (on) => {
    feasting = on;
    feast.visible = on;
  };
  g.update = (t) => {
    idle(bride, t, feasting && Math.sin(t * 0.6) > 0.4 ? 2 : 0);
    idle(groom, t + 1, feasting && Math.sin(t * 0.6 + 1) > 0.4 ? 2 : 0);
    idle(steward, t + 2, feasting && Math.sin(t * 0.8) > 0.7 ? 1 : 0);
    guests.forEach((c, i) => idle(c, t + i * 1.7, feasting && Math.sin(t * 0.7 + i * 2) > 0.5 ? 1 : 0));
  };
  return g;
}

/* ---------------------------------------------------------- samaritan */

export type SamaritanStage = 'lying' | 'bandaged' | 'riding' | 'inn';
export interface SamaritanView extends THREE.Group {
  donkey: Animal;
  setStage(s: SamaritanStage): void;
  /** Two travellers who walk past without stopping. */
  startPassers(): void;
  update(t: number, donkey: Point | null, heading: number, moving: number): void;
}

/** The hurt traveller on the bridge, the donkey, two who pass by, and the inn with its flag and host. */
export function samaritanView(): SamaritanView {
  const g = new THREE.Group() as SamaritanView;
  const look = VILLAGER_PALETTES[1 % VILLAGER_PALETTES.length];
  const traveller = makeCharacter('hanbok', { ...look.palette, top: '#d6d3d1', bottom: '#a8a29e' });
  const bandage = mesh(new THREE.TorusGeometry(0.42, 0.07, 6, 18).rotateX(Math.PI / 2), lambert('#ffffff'), false);
  bandage.position.y = 0.12;
  traveller.head.add(bandage);
  g.add(traveller);
  g.donkey = animal('donkey');
  const saddle = mesh(new THREE.BoxGeometry(0.9, 0.18, 1), lambert('#b91c1c'));
  saddle.position.y = 1.32;
  g.donkey.add(saddle);
  g.add(g.donkey);

  const passers = [0, 4].map((lk) => {
    const p = VILLAGER_PALETTES[lk % VILLAGER_PALETTES.length];
    const c = makeCharacter(p.kind, p.palette);
    c.visible = false;
    g.add(c);
    return c;
  });
  let passersAt = -99;

  // The inn: a flag on a pole, a low wooden platform, the host at the door.
  const [hx, hz] = INN_HOST;
  const hy = heightAt(hx, hz);
  const pole = mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.6, 6), lambert('#6b4a32'));
  pole.position.set(hx + 4.5, hy + 2.3, hz);
  const flag = mesh(
    new THREE.PlaneGeometry(1.1, 2.2),
    new THREE.MeshLambertMaterial({ map: labelTexture(tr('주막'), '#fafaf9', '#1c1917'), side: THREE.DoubleSide }),
    false,
  );
  flag.position.set(hx + 4.5 + 0.65, hy + 3.3, hz);
  flag.rotation.y = Math.PI / 2;
  const bench = mesh(new THREE.BoxGeometry(3.2, 0.45, 2), lambert('#a16207'));
  bench.position.set(hx - 5, hy + 0.22, hz - 1.5);
  g.add(pole, flag, bench);
  const hostLook = VILLAGER_PALETTES[6 % VILLAGER_PALETTES.length];
  const host = makeCharacter(hostLook.kind === 'robot' ? 'hanbok' : hostLook.kind, { ...hostLook.palette, top: '#fef3c7', bottom: '#78716c' });
  host.position.set(hx, hy, hz);
  host.rotation.y = Math.PI;
  g.add(host);

  let stage: SamaritanStage = 'lying';
  let thanks = 0;
  g.setStage = (s) => {
    stage = s;
    bandage.visible = s !== 'lying';
    traveller.rotation.set(0, 0, 0);
    if (s === 'lying' || s === 'bandaged') {
      const [x, z] = TRAVELLER;
      const y = heightAt(x, z);
      traveller.position.set(x, y + (s === 'lying' ? 0.35 : -0.25), z);
      if (s === 'lying') traveller.rotation.set(-Math.PI / 2, 0, 0.3);
      else traveller.rotation.y = -0.6;
    }
    if (s === 'inn') {
      traveller.position.set(bench.position.x, hy + 0.1, bench.position.z);
      traveller.rotation.y = Math.PI;
      g.donkey.position.set(pole.position.x + 1.2, hy, hz + 1.5);
      g.donkey.rotation.y = -Math.PI / 2;
      thanks = 1;
    }
    g.donkey.visible = s === 'riding' || s === 'inn';
  };
  g.startPassers = () => (passersAt = -1);
  g.setStage('lying');
  g.update = (t, at, heading, moving) => {
    if (passersAt === -1) passersAt = t;
    passers.forEach((c, i) => {
      const k = (t - passersAt - i * 1.2) / 13;
      c.visible = k > 0 && k < 1;
      if (!c.visible) return;
      const z = 444 + k * 86;
      c.position.set(-4 + i * 0.8, heightAt(-4, z), z);
      c.rotation.y = 0;
      idle(c, t, 0, 4);
    });
    if (at && stage !== 'inn') {
      g.donkey.visible = true;
      g.donkey.position.set(at[0], heightAt(at[0], at[1]), at[1]);
      g.donkey.rotation.y = heading;
      g.donkey.animate(t, moving);
    } else g.donkey.animate(t, 0);
    if (stage === 'riding') {
      traveller.position.copy(g.donkey.position).add(new THREE.Vector3(0, 1.05, 0));
      traveller.rotation.set(0, g.donkey.rotation.y, 0);
    }
    traveller.animate(t, { speed: 0, grounded: true, emote: thanks && Math.sin(t * 0.7) > 0.6 ? 1 : 0, riding: stage === 'riding' || stage === 'bandaged' || stage === 'inn', landed: 9 });
    idle(host, t + 3, stage === 'inn' && Math.sin(t * 0.5) > 0.7 ? 1 : 0);
  };
  return g;
}
