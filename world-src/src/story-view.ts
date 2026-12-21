/**
 * Scenes for the story journey: the parted sea, picnic mats and baskets, the sheepfold, the
 * father in his gat and the feast table, plus purple chapter markers. Procedural meshes only.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { SEA_FLOOR, SEA_LEVEL, heightAt } from './island';
import { VILLAGER_PALETTES, makeCharacter, type Character } from './characters';
import { ALL_CHAPTERS, BREAD_MATS, FATHER_HOME, FEAST, FOLD, LOST_SHEEP, SEA_PATH, STORY_KID, type ChapterKey } from './story';

export function lambert(color: string, extra: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color, ...extra });
}
export function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadows = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = shadows;
  m.receiveShadow = true;
  return m;
}
export const ease = (k: number) => k * k * (3 - 2 * k);

/* ------------------------------------------------------------ the sea */

export interface SeaView extends THREE.Group {
  setOpen(open: boolean): void;
  update(t: number, dt: number): void;
}

/** Two tall walls of water either side of a sandy floor; they rise when the sea parts. */
export function seaPathView(): SeaView {
  const g = new THREE.Group() as SeaView;
  const len = SEA_PATH.z1 - SEA_PATH.z0 + 8;
  const midZ = (SEA_PATH.z0 + SEA_PATH.z1) / 2;
  const floor = new THREE.Group();
  floor.add(mesh(new THREE.PlaneGeometry(SEA_PATH.half * 2 + 1.5, len).rotateX(-Math.PI / 2), lambert('#cdb98f'), false));
  floor.position.set(SEA_PATH.x, SEA_FLOOR + 0.02, midZ);
  // Wet ripples on the floor: a few darker stripes.
  for (let i = 0; i < 18; i++) {
    const s = mesh(new THREE.PlaneGeometry(SEA_PATH.half * 2, 0.5).rotateX(-Math.PI / 2), lambert('#b59f74'), false);
    s.position.set(0, 0.01, -len / 2 + (i + 0.5) * (len / 18));
    floor.add(s);
  }
  bake(floor);
  const H = 7;
  const water = new THREE.MeshPhongMaterial({ color: '#1f6fae', transparent: true, opacity: 0.82, shininess: 90, specular: '#bfe6ff' });
  const foam = new THREE.MeshPhongMaterial({ color: '#4fa3d9', transparent: true, opacity: 0.85, shininess: 60 });
  const walls = [-1, 1].map((side) => {
    const w = new THREE.Group();
    const body = mesh(new THREE.BoxGeometry(3, H, len).translate(0, H / 2, 0), water, false);
    const top = mesh(new THREE.BoxGeometry(3.1, 0.25, len).translate(0, H, 0), foam, false);
    // A white crest only along the inner edge, where the water curls over.
    const crest = mesh(new THREE.BoxGeometry(0.35, 0.4, len).translate(-side * 1.45, H + 0.05, 0), lambert('#f0f9ff'), false);
    w.add(crest);
    w.add(body, top);
    bake(w);
    w.position.set(SEA_PATH.x + side * (SEA_PATH.half + 1.6), SEA_LEVEL, midZ);
    return w;
  });
  // Fish swimming inside the walls.
  const fishMat = lambert('#f59e0b');
  const fish = Array.from({ length: 12 }, (_, i) => {
    const f = mesh(new THREE.ConeGeometry(0.35, 1.1, 6).rotateX(Math.PI / 2), i % 3 ? fishMat : lambert('#f472b6'), false);
    walls[i % 2].add(f);
    return { f, z: -len / 2 + ((i * 37) % 100) / 100 * len, y: 1.5 + (i % 4) * 1.2, speed: 2 + (i % 5) };
  });
  g.add(floor, ...walls);
  let want = 0;
  let k = 0;
  const apply = () => {
    const e = ease(k);
    for (const w of walls) w.scale.y = Math.max(0.001, e);
    floor.scale.x = Math.max(0.001, e);
    g.visible = k > 0.002;
  };
  apply();
  g.setOpen = (open) => (want = open ? 1 : 0);
  g.update = (t, dt) => {
    if (k !== want) {
      k = want > k ? Math.min(1, k + dt / 2.4) : Math.max(0, k - dt / 1.6);
      apply();
    }
    if (!g.visible) return;
    for (const it of fish) {
      it.z += it.speed * dt;
      if (it.z > len / 2) it.z = -len / 2;
      it.f.position.set(Math.sin(t + it.y) * 0.6, it.y, it.z);
    }
  };
  return g;
}

/* --------------------------------------------------------- the bread */

export interface BreadView extends THREE.Group {
  setShared(i: number, on: boolean): void;
  setBaskets(on: boolean): void;
  update(t: number): void;
}

function basket(): THREE.Group {
  const b = new THREE.Group();
  const body = mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.4, 12, 1, true), lambert('#a16207', { side: THREE.DoubleSide }));
  body.position.y = 0.2;
  const rim = mesh(new THREE.TorusGeometry(0.42, 0.05, 6, 16).rotateX(Math.PI / 2), lambert('#854d0e'));
  rim.position.y = 0.4;
  const fill = mesh(new THREE.SphereGeometry(0.36, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), lambert('#fef3c7'));
  fill.position.y = 0.3;
  fill.scale.y = 0.5;
  b.add(body, rim, fill);
  return bake(b, { key: 'basket' });
}

/** The lunch basket the walker carries while sharing. */
export function lunchBasket(): THREE.Group {
  const b = basket();
  b.scale.setScalar(0.8);
  return b;
}

/** Five straw mats with two neighbours each; a meal appears once shared; twelve baskets at the end. */
export function breadView(): BreadView {
  const g = new THREE.Group() as BreadView;
  const meals: THREE.Group[] = [];
  const people: { c: Character; i: number }[] = [];
  const mats = new THREE.Group();
  BREAD_MATS.forEach(([x, z], i) => {
    const y = heightAt(x, z);
    const mat = mesh(new THREE.BoxGeometry(3.4, 0.06, 2.4), lambert('#e3cf98'));
    mat.position.set(x, y + 0.03, z);
    const edge = mesh(new THREE.BoxGeometry(3.5, 0.05, 2.5), lambert('#b45309'), false);
    edge.position.set(x, y + 0.01, z);
    mats.add(edge, mat);
    for (const side of [-1, 1]) {
      const look = VILLAGER_PALETTES[(i * 2 + (side > 0 ? 1 : 0)) % VILLAGER_PALETTES.length];
      const c = makeCharacter(look.kind, look.palette);
      c.scale.setScalar(0.85);
      c.position.set(x + side * 1.05, y - 0.25, z);
      c.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      g.add(c);
      people.push({ c, i });
    }
    const meal = new THREE.Group();
    const plate = mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 14), lambert('#fafaf9'));
    const cake = mesh(new THREE.BoxGeometry(0.5, 0.16, 0.3), lambert('#f5f5f4'));
    cake.position.y = 0.11;
    const fishDish = mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 14), lambert('#e7e5e4'));
    fishDish.position.set(0.7, 0, 0.2);
    const fish = mesh(new THREE.ConeGeometry(0.15, 0.6, 6).rotateZ(Math.PI / 2), lambert('#d97706'));
    fish.position.set(0.7, 0.1, 0.2);
    meal.add(plate, cake, fishDish, fish);
    bake(meal, { key: 'meal' });
    meal.position.set(x - 0.2, y + 0.08, z);
    meal.visible = false;
    g.add(meal);
    meals.push(meal);
  });
  g.add(bake(mats));
  const baskets = new THREE.Group();
  for (let i = 0; i < 12; i++) {
    const a = Math.PI * 0.15 + (i / 11) * Math.PI * 0.7;
    const b = basket();
    const bx = STORY_KID[0] - 3.2 * Math.cos(a) - 1.5;
    const bz = STORY_KID[1] - 3.2 * Math.sin(a) + 1.5;
    b.position.set(bx, heightAt(bx, bz), bz);
    baskets.add(b);
  }
  bake(baskets);
  baskets.visible = false;
  g.add(baskets);
  const happy = new Set<number>();
  g.setShared = (i, on) => {
    meals[i].visible = on;
    if (on) happy.add(i);
    else happy.delete(i);
  };
  g.setBaskets = (on) => (baskets.visible = on);
  g.update = (t) => {
    people.forEach(({ c, i }, k) => c.animate(t + k * 0.9, { speed: 0, grounded: true, emote: happy.has(i) && Math.sin(t * 0.7 + k) > 0.6 ? 1 : 0, riding: false, landed: 9 }));
  };
  return g;
}

/* --------------------------------------------------------- the sheep */

function sheep(): THREE.Group {
  const s = new THREE.Group();
  const wool = lambert('#f5f5f4');
  const dark = lambert('#3f3f46');
  for (const [x, y, z, r] of [[0, 0.75, 0, 0.55], [0.3, 0.8, 0.3, 0.38], [-0.3, 0.8, 0.3, 0.38], [0.28, 0.78, -0.32, 0.38], [-0.28, 0.78, -0.32, 0.38], [0, 1.08, 0, 0.4]] as const) {
    const p = mesh(new THREE.SphereGeometry(r, 10, 8), wool);
    p.position.set(x, y, z);
    s.add(p);
  }
  const head = mesh(new THREE.SphereGeometry(0.26, 10, 8), dark);
  head.position.set(0, 0.95, 0.62);
  head.scale.set(0.9, 1, 1.2);
  for (const sx of [-1, 1]) {
    const ear = mesh(new THREE.SphereGeometry(0.1, 6, 4), dark);
    ear.position.set(sx * 0.24, 1.02, 0.56);
    ear.scale.set(1.6, 0.6, 0.8);
    s.add(ear);
  }
  for (const [x, z] of [[0.25, 0.3], [-0.25, 0.3], [0.25, -0.3], [-0.25, -0.3]] as const) {
    const leg = mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.45, 6), dark);
    leg.position.set(x, 0.22, z);
    s.add(leg);
  }
  bake(s, { key: 'flock-sheep' });
  // Last child: the flock nods with it.
  s.add(head);
  return s;
}

export interface SheepView extends THREE.Group {
  /** The lost one; main.ts moves it between the hill, the walker's arms and the fold. */
  lost: THREE.Group;
  setLostAt(where: 'hill' | 'fold'): void;
  update(t: number): void;
}

/** A round fold of posts and rails with a flock inside, and one sheep out on the hill. */
export function sheepView(): SheepView {
  const g = new THREE.Group() as SheepView;
  const [fx, fz] = FOLD;
  const fy = heightAt(fx, fz);
  const wood = lambert('#8b5e34');
  const R = 6.5;
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    if (i === 16) continue; // the opening faces the lane (north-east)
    const px = fx + Math.cos(a) * R;
    const pz = fz + Math.sin(a) * R;
    const post = mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.4, 6), wood);
    post.position.set(px, heightAt(px, pz) + 0.7, pz);
    g.add(post);
    if (i === 15) continue;
    const b = (((i + 1) % 18) / 18) * Math.PI * 2;
    const qx = fx + Math.cos(b) * R;
    const qz = fz + Math.sin(b) * R;
    for (const h of [0.55, 1.05]) {
      const rail = mesh(new THREE.BoxGeometry(0.08, 0.1, Math.hypot(qx - px, qz - pz)), wood);
      rail.position.set((px + qx) / 2, (heightAt(px, pz) + heightAt(qx, qz)) / 2 + h, (pz + qz) / 2);
      rail.lookAt(qx, rail.position.y, qz);
      g.add(rail);
    }
  }
  bake(g);
  const flock: THREE.Group[] = [];
  for (let i = 0; i < 14; i++) {
    const s = sheep();
    const a = i * 2.4;
    const r = 1.2 + (i % 4) * 1.1;
    s.position.set(fx + Math.cos(a) * r, fy, fz + Math.sin(a) * r);
    s.rotation.y = a * 1.7;
    s.scale.setScalar(0.85 + (i % 3) * 0.08);
    g.add(s);
    flock.push(s);
  }
  const lost = sheep();
  g.add(lost);
  g.lost = lost;
  g.setLostAt = (where) => {
    if (lost.parent !== g) g.add(lost);
    lost.scale.setScalar(1);
    lost.rotation.set(0, where === 'hill' ? 2.2 : 0.4, 0);
    const [x, z] = where === 'hill' ? LOST_SHEEP : [fx + 2.2, fz - 1.5];
    lost.position.set(x, heightAt(x, z), z);
  };
  g.setLostAt('hill');
  g.update = (t) => {
    flock.forEach((s, i) => {
      s.position.y = fy + Math.max(0, Math.sin(t * 2 + i)) * 0.05;
      s.children[s.children.length - 1].position.y = 0.95 - Math.max(0, Math.sin(t * 0.8 + i * 1.3)) * 0.35;
    });
    if (lost.parent === g) lost.rotation.z = Math.sin(t * 6) * 0.04;
  };
  return g;
}

/** A little hand lantern (청사초롱 shape) that glows; carried at night. */
export function handLantern(): THREE.Group {
  const g = new THREE.Group();
  const stick = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), lambert('#6b4a32'), false);
  stick.rotation.z = Math.PI / 2.6;
  stick.position.set(0.25, 0.3, 0);
  const shade = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.4, 10), lambert('#ef4444', { emissive: '#fb923c', emissiveIntensity: 1.2 }), false);
  shade.position.set(0.6, 0.05, 0);
  const band = mesh(new THREE.CylinderGeometry(0.205, 0.205, 0.12, 10), lambert('#2563eb', { emissive: '#1d4ed8', emissiveIntensity: 0.6 }), false);
  band.position.set(0.6, 0.18, 0);
  g.add(stick, shade, band);
  return bake(g, { key: 'hand-lantern' });
}

/* -------------------------------------------------------- the father */

/** The father: white dopo and a black horsehair gat. */
export function fatherView(): Character {
  const c = makeCharacter('hanbok', { top: '#f8fafc', bottom: '#e2e8f0', accent: '#78716c', skin: '#f3d2b5', hair: '#a8a29e' });
  const gat = new THREE.Group();
  const black = new THREE.MeshLambertMaterial({ color: '#18181b', transparent: true, opacity: 0.88 });
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.03, 24), black);
  brim.position.y = 0.36;
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.55, 16), black);
  crown.position.y = 0.66;
  gat.add(brim, crown);
  c.head.add(gat);
  c.position.set(FATHER_HOME[0], heightAt(...FATHER_HOME), FATHER_HOME[1]);
  c.rotation.y = Math.PI;
  return c;
}

/* --------------------------------------------------------- the feast */

/** A long low table with bowls in the yard, and red lanterns strung over it. */
export function feastView(): THREE.Group {
  const g = new THREE.Group();
  const [x, z] = FEAST;
  const y = heightAt(x, z);
  const top = mesh(new THREE.BoxGeometry(7, 0.18, 2), lambert('#9a3412'));
  top.position.set(x, y + 0.55, z + 4);
  g.add(top);
  for (const [lx, lz] of [[-3.2, -0.8], [3.2, -0.8], [-3.2, 0.8], [3.2, 0.8]] as const) {
    const leg = mesh(new THREE.BoxGeometry(0.2, 0.5, 0.2), lambert('#7c2d12'));
    leg.position.set(x + lx, y + 0.25, z + 4 + lz);
    g.add(leg);
  }
  const colors = ['#fef3c7', '#fecaca', '#bbf7d0', '#fde68a', '#e0e7ff', '#fed7aa'];
  for (let i = 0; i < 12; i++) {
    const bowl = mesh(new THREE.SphereGeometry(0.28, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), lambert('#fafaf9', { side: THREE.DoubleSide }));
    bowl.position.set(x - 3 + (i % 6) * 1.2, y + 0.92, z + 4 + (i < 6 ? -0.45 : 0.45));
    const food = mesh(new THREE.SphereGeometry(0.22, 8, 6), lambert(colors[i % colors.length]));
    food.scale.y = 0.45;
    food.position.copy(bowl.position).add(new THREE.Vector3(0, -0.04, 0));
    g.add(bowl, food);
  }
  const string = mesh(new THREE.CylinderGeometry(0.02, 0.02, 9, 4).rotateZ(Math.PI / 2), lambert('#57534e'), false);
  string.position.set(x, y + 3.6, z + 4);
  g.add(string);
  for (let i = 0; i < 7; i++) {
    const l = mesh(new THREE.SphereGeometry(0.25, 10, 8), lambert('#dc2626', { emissive: '#f97316', emissiveIntensity: 1 }), false);
    l.scale.y = 1.3;
    l.position.set(x - 3.6 + i * 1.2, y + 3.25, z + 4);
    g.add(l);
  }
  bake(g);
  g.visible = false;
  return g;
}

/* ------------------------------------------------------- the markers */

export interface StoryMarkersView extends THREE.Group {
  update(t: number, show: Set<ChapterKey>): void;
}

function badgeTexture(emoji: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#7c3aed';
  g.beginPath();
  g.arc(64, 60, 54, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#ffffff';
  g.lineWidth = 8;
  g.stroke();
  g.font = '64px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(emoji, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Purple ring, soft beam and a badge at each chapter start (only the ones that are open). */
export function storyMarkers(): StoryMarkersView {
  const g = new THREE.Group() as StoryMarkersView;
  const items = ALL_CHAPTERS.map((c) => {
    const y = heightAt(...c.start);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.2, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#a78bfa', transparent: true, opacity: 0.9, depthWrite: false }),
    );
    ring.position.set(c.start[0], y + 0.08, c.start[1]);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.6, 8, 20, 1, true),
      new THREE.MeshBasicMaterial({ color: '#c4b5fd', transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }),
    );
    beam.position.y = 4;
    ring.add(beam);
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTexture(c.emoji), transparent: true, depthWrite: false }));
    badge.scale.set(2.4, 2.4, 1);
    g.add(ring, badge);
    return { key: c.key, ring, badge, x: c.start[0], z: c.start[1], y };
  });
  g.update = (t, show) => {
    for (const it of items) {
      const on = show.has(it.key);
      it.ring.visible = it.badge.visible = on;
      if (!on) continue;
      it.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
      it.badge.position.set(it.x, it.y + 3.4 + Math.sin(t * 2) * 0.25, it.z);
    }
  };
  return g;
}
