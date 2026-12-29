/**
 * "다윗의 수금": a king who cannot sleep sits in his pavilion east of the plaza with darkness around him.
 * With every song a part of it lifts and lamps light up. Procedural meshes only.
 */
import * as THREE from 'three';
import { animal } from './animals';
import { bake } from './batch';
import { pavilion } from './hanok';
import { heightAt } from './island';
import { makeCharacter } from './characters';
import { glow } from './story-extra';
import { dot, person, pool, soft, stand } from './story-star';
import { lambert, mesh } from './story-view';
import { HARP_SPOT, HARP_TREE, KING, PAVILION } from './story';

/** The same four colours as the buttons on the screen (.harp-strings in styles.css). */
const STRING_COLORS = ['#f87171', '#fbbf24', '#4ade80', '#60a5fa'];

export interface HarpView extends THREE.Group {
  setActive(on: boolean): void;
  reset(done: boolean): void;
  take(): void;
  /** Songs played, 0…3. */
  setSongs(n: number): void;
  /** A note rises from the harp in the string's colour. */
  note(string: number): void;
  bow(): void;
  update(t: number, dt: number): void;
}

/** A small lyre with four coloured strings. */
export function harpMesh(): THREE.Group {
  const g = new THREE.Group();
  const wood = lambert('#a8692f');
  const bowl = mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 18, Math.PI).rotateZ(Math.PI), wood);
  bowl.position.y = 0.36;
  g.add(bowl);
  for (const s of [-1, 1]) {
    const arm = mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.5, 7), wood);
    arm.position.set(s * 0.36, 0.6, 0);
    arm.rotation.z = -s * 0.1;
    g.add(arm);
  }
  const bar = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.96, 7).rotateZ(Math.PI / 2), lambert('#7c4a1e'));
  bar.position.y = 0.86;
  g.add(bar);
  STRING_COLORS.forEach((c, i) => {
    const s = mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.72, 4), lambert(c, { emissive: c, emissiveIntensity: 0.5 }), false);
    s.position.set(-0.2 + i * 0.133, 0.49, 0);
    g.add(s);
  });
  return bake(g);
}

function noteTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d')!;
  x.fillStyle = '#ffffff';
  x.beginPath();
  x.ellipse(24, 48, 12, 9, -0.35, 0, Math.PI * 2);
  x.fill();
  x.fillRect(32, 10, 5, 38);
  x.beginPath();
  x.moveTo(37, 10);
  x.quadraticCurveTo(56, 20, 48, 36);
  x.quadraticCurveTo(50, 24, 37, 22);
  x.fill();
  return new THREE.CanvasTexture(c);
}

function crown(): THREE.Group {
  const g = new THREE.Group();
  const gold = lambert('#facc15', { emissive: '#a16207', emissiveIntensity: 0.5, side: THREE.DoubleSide });
  g.add(mesh(new THREE.CylinderGeometry(0.34, 0.31, 0.16, 16, 1, true), gold));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const p = mesh(new THREE.ConeGeometry(0.075, 0.2, 5), gold);
    p.position.set(Math.cos(a) * 0.33, 0.16, Math.sin(a) * 0.33);
    g.add(p);
  }
  return bake(g);
}

/** The cherry tree the harp leans under, a step behind the place to stand. */
function cherry(): THREE.Group {
  const g = new THREE.Group();
  const trunk = mesh(new THREE.CylinderGeometry(0.2, 0.32, 2.6, 7), lambert('#6e4b3a'));
  trunk.position.y = 1.3;
  g.add(trunk);
  for (const [x, y, z, r, c] of [[0, 3.6, 0, 1.9, '#f9c5d8'], [1.3, 3.2, 0.5, 1.2, '#fbd7e4'], [-1.2, 3.3, -0.4, 1.25, '#f7b6ce']] as const) {
    const b = mesh(new THREE.IcosahedronGeometry(r, 1), lambert(c, { flatShading: true }));
    b.position.set(x, y, z);
    g.add(b);
  }
  bake(g);
  stand(g, [HARP_TREE[0] - 2.4, HARP_TREE[1] - 2]);
  return g;
}

/** Height of the pavilion floor over the ground. */
const FLOOR = 1.2;
const PUFFS = 9;
const NOTES = 10;
const NOTE_LIFE = 2.2;

export function harpView(calm: boolean): HarpView {
  const g = new THREE.Group() as HarpView;
  const ground = heightAt(PAVILION.x, PAVILION.z);
  g.add(pavilion(PAVILION, ground), cherry());

  const harp = harpMesh();
  harp.scale.setScalar(1.5);
  g.add(harp);

  /* four lamps under the roof */
  const lamps = [[-1, 1], [1, -1], [1, 1], [-1, -1]].map(([sx, sz]) => {
    const mat = lambert('#7f1d1d', { emissive: '#fb923c', emissiveIntensity: 0 });
    const shade = mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.55, 12), mat, false);
    shade.position.set(PAVILION.x + sx * 3.4, ground + 3.75, PAVILION.z + sz * 3.4);
    const halo = glow('#ffb55e', 4.2, 0);
    halo.position.copy(shade.position);
    halo.renderOrder = 2;
    g.add(shade, halo);
    return { mat, halo, k: 0 };
  });
  const warm = pool(HARP_SPOT[0] + 0.4, HARP_SPOT[1], 7, '#ffbf6b');
  warm.renderOrder = 2;
  g.add(warm);

  /* the darkness around the king */
  const smoke = new THREE.SpriteMaterial({ map: soft, color: '#14122b', transparent: true, opacity: 0, depthWrite: false });
  const puffs = Array.from({ length: PUFFS }, () => {
    const s = new THREE.Sprite(smoke);
    s.renderOrder = 1;
    g.add(s);
    return s;
  });

  const noteMap = noteTexture();
  const notes = Array.from({ length: NOTES }, () => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteMap, transparent: true, opacity: 0, depthWrite: false }));
    s.visible = false;
    s.renderOrder = 2;
    g.add(s);
    return { s, age: NOTE_LIFE, string: 0 };
  });
  let nextNote = 0;

  const cushion = mesh(new THREE.CylinderGeometry(1, 1.05, 0.28, 18), lambert('#9f1239'));
  cushion.position.set(KING[0], ground + FLOOR + 0.12, KING[1]);
  g.add(cushion);

  /* the king, and David's sheep under the tree */
  const people = new THREE.Group();
  const king = makeCharacter('hanbok', { top: '#7c1d2e', bottom: '#3b1d4f', accent: '#facc15', skin: '#f3d2b5', hair: '#4b5563' });
  king.scale.setScalar(1.35);
  const head = crown();
  head.position.y = 0.62;
  king.head.add(head);
  king.rotation.order = 'YXZ';
  king.rotation.y = Math.PI / 2;
  people.add(king);
  const lord = person(king);
  const flock = ([[3, -3.4], [-3.8, -4.6]] as [number, number][]).map(([dx, dz], i) => {
    const s = animal('sheep');
    stand(s, [HARP_TREE[0] + dx, HARP_TREE[1] + dz]);
    s.rotation.y = i ? 1.2 : -0.7;
    people.add(s);
    return s;
  });

  let telling = false;
  let done = false;
  let songs = 0;
  let taken = false;
  let bowed = false;
  let light = 0;

  g.setActive = (on) => {
    telling = on;
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.reset = (d) => {
    done = taken = d;
    songs = d ? 3 : 0;
    light = d ? 1 : 0;
    bowed = false;
    for (const l of lamps) l.k = light;
    for (const n of notes) n.age = NOTE_LIFE;
  };
  g.take = () => (taken = true);
  g.setSongs = (n) => (songs = n);
  g.note = (i) => {
    const n = notes[nextNote];
    nextNote = (nextNote + 1) % NOTES;
    n.age = 0;
    n.string = i;
    n.s.material.color.set(STRING_COLORS[i]);
  };
  g.bow = () => (bowed = true);
  g.setActive(false);
  g.reset(false);

  g.update = (t, dt) => {
    const to = (from: number, goal: number, speed: number) => from + Math.max(-speed * dt, Math.min(speed * dt, goal - from));
    // By the tree before the story takes it; beside the king's seat afterwards.
    harp.visible = !taken || done;
    if (done) harp.position.set(KING[0] + 0.4, ground + FLOOR, KING[1] + 1.9);
    else harp.position.set(HARP_TREE[0] - 1.5, heightAt(HARP_TREE[0] - 1.5, HARP_TREE[1] - 0.6), HARP_TREE[1] - 0.6);
    harp.rotation.set(0, Math.PI / 3, done ? 0 : -0.25);

    light = to(light, songs / 3, 0.45);
    lamps.forEach((l, i) => {
      // One lamp for each of the first two songs, both of the others for the last.
      l.k = to(l.k, songs > Math.min(i, 2) ? 1 : 0, 0.9);
      l.mat.emissiveIntensity = l.k * 1.4;
      l.halo.visible = l.k > 0.01;
      l.halo.material.opacity = l.k * (0.72 + (calm ? 0 : Math.sin(t * 2 + i) * 0.06));
    });
    warm.visible = light > 0.01;
    warm.material.opacity = 0.7 * light;

    smoke.opacity = telling ? 0.62 * (1 - light) : 0;
    puffs.forEach((s, i) => {
      s.visible = smoke.opacity > 0.01;
      if (!s.visible) return;
      const a = dot(i, 1) * Math.PI * 2 + (calm ? 0 : t * (0.12 + dot(i, 2) * 0.12));
      const r = 1.2 + dot(i, 3) * 1.7;
      s.position.set(KING[0] - 0.6 + Math.cos(a) * r, ground + FLOOR + 0.9 + dot(i, 4) * 1.7, KING[1] + Math.sin(a) * r);
      s.scale.setScalar(2.6 + dot(i, 5) * 1.4);
    });

    for (const n of notes) {
      n.age += dt;
      n.s.visible = n.age < NOTE_LIFE;
      if (!n.s.visible) continue;
      const k = n.age / NOTE_LIFE;
      n.s.position.set(HARP_SPOT[0] - k * 4.6, heightAt(...HARP_SPOT) + 1.7 + k * 1.6 + Math.sin(k * 6 + n.string) * 0.25, HARP_SPOT[1] - (n.string - 1.5) * 0.7);
      n.s.scale.setScalar(0.75);
      n.s.material.opacity = Math.min(1, k * 8) * (1 - k * k);
    }

    if (!telling) return;
    flock.forEach((s, i) => s.animate(t + i * 1.4, 0));
    // Bent over at first; he sits up a little with every song and waves at the end.
    lord.move(t * 0.7, 0, bowed ? 1 : 0);
    king.position.set(KING[0], ground + FLOOR - 0.18 + light * 0.16, KING[1]);
    king.rotation.x = 0.5 * (1 - light);
  };
  return g;
}
