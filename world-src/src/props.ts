/**
 * Small game props: the electric scooter, the 엽전 coins, mission start markers, the twisted
 * shapes, the parcel box and street lamps. Procedural meshes only.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { BRIDGE, heightAt } from './island';
import { glowTexture } from './hanok';
import { MISSIONS, ERROR_SPOTS, type MissionKey } from './missions';
import type { Spot } from './village';

function lambert(color: string, extra: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color, ...extra });
}
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadows = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = shadows;
  m.receiveShadow = true;
  return m;
}

/* --------------------------------------------------------------- scooter */

export interface ScooterView extends THREE.Group {
  setSpeed(speed: number, steer: number): void;
  setHeadlight(on: number): void;
}

/** A chunky little electric scooter in the accent colour with a mint trim. */
export function scooterMesh(color = '#4f46e5'): ScooterView {
  const g = new THREE.Group() as ScooterView;
  const body = lambert(color);
  const trim = lambert('#5eead4');
  const dark = lambert('#27272a');
  const deck = mesh(new THREE.BoxGeometry(0.7, 0.18, 2.0), body);
  deck.position.y = 0.42;
  const grip = mesh(new THREE.BoxGeometry(0.6, 0.04, 1.5), dark);
  grip.position.set(0, 0.53, -0.1);
  const rearGuard = mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.5, 12, 1, true, -Math.PI / 2, Math.PI).rotateZ(Math.PI / 2), body);
  rearGuard.position.set(0, 0.36, -0.85);
  const front = new THREE.Group();
  const stem = mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.4, 8), body);
  stem.position.y = 0.95;
  stem.rotation.x = -0.18;
  const bar = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 8).rotateZ(Math.PI / 2), dark);
  bar.position.set(0, 1.62, 0.12);
  const lampMat = lambert('#fff7d6', { emissive: '#fff2b3', emissiveIntensity: 0.2 });
  const lamp = mesh(new THREE.SphereGeometry(0.14, 10, 8), lampMat, false);
  lamp.position.set(0, 1.25, 0.2);
  const basket = mesh(new THREE.BoxGeometry(0.55, 0.35, 0.4), trim);
  basket.position.set(0, 1.18, 0.4);
  front.add(stem, bar, lamp, basket);
  front.position.z = 0.85;
  const wheelGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 14).rotateZ(Math.PI / 2);
  const wheels = [0.85, -0.85].map((z) => {
    const w = new THREE.Group();
    w.add(mesh(wheelGeo, dark));
    w.position.set(0, 0.3, z);
    const hub = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.22, 8).rotateZ(Math.PI / 2), trim);
    w.add(hub);
    return bake(w);
  });
  // Everything but the lamp, the wheels and the turning front is one piece.
  bake(front, { keep: [lamp] });
  front.add(wheels[0]);
  wheels[0].position.set(0, 0.3, 0);
  const frame = new THREE.Group();
  frame.add(deck, grip, rearGuard);
  g.add(bake(frame), front, wheels[1]);
  const beam = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: '#fff1b8', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  beam.scale.setScalar(2.4);
  beam.position.set(0, 1.25, 1.2);
  g.add(beam);
  g.setSpeed = (speed, steer) => {
    for (const w of wheels) w.rotation.x += speed * 0.05;
    front.rotation.y = -steer * 0.35;
    g.rotation.z = -steer * Math.min(1, Math.abs(speed) / 20) * 0.12;
  };
  g.setHeadlight = (on) => {
    lampMat.emissiveIntensity = 0.2 + on * 1.5;
    beam.material.opacity = on * 0.9;
    beam.visible = on > 0.01;
  };
  return g;
}

/* ----------------------------------------------------------------- coins */

/** Round gold coin with a square hole (yeopjeon style), as a texture on a thin disc. */
function coinTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(54, 50, 6, 64, 64, 64);
  grad.addColorStop(0, '#fff3b0');
  grad.addColorStop(0.6, '#f5c242');
  grad.addColorStop(1, '#b8860b');
  g.fillStyle = grad;
  g.beginPath();
  g.arc(64, 64, 62, 0, Math.PI * 2);
  g.fill();
  g.strokeStyle = '#a16207';
  g.lineWidth = 5;
  g.beginPath();
  g.arc(64, 64, 52, 0, Math.PI * 2);
  g.stroke();
  g.lineWidth = 4;
  g.strokeRect(46, 46, 36, 36);
  g.clearRect(50, 50, 28, 28);
  for (const [x, y] of [[64, 28], [100, 64], [64, 100], [28, 64]]) {
    g.fillStyle = '#b07d10';
    g.fillRect(x - 5, y - 5, 10, 10);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export interface CoinsView {
  mesh: THREE.InstancedMesh;
  update(t: number, taken: Set<number>): void;
  /** Little burst where a coin was picked up. */
  pop(i: number): void;
}

export function coinsMesh(coins: Spot[]): CoinsView {
  const tex = coinTexture();
  const mat = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide, emissive: '#7a5600', emissiveIntensity: 0.35 });
  const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.1, 1.1), mat, coins.length);
  im.castShadow = true;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const p = new THREE.Vector3();
  const s = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const base = coins.map((c) => heightAt(c.x, c.z));
  const popping = new Map<number, number>();
  let last = 0;
  return {
    mesh: im,
    update(t, taken) {
      const dt = t - last;
      last = t;
      coins.forEach((c, i) => {
        let k = 1;
        let lift = 0;
        if (taken.has(i)) {
          const left = popping.get(i);
          if (left === undefined || left <= 0) {
            k = 0;
          } else {
            popping.set(i, left - dt);
            k = left / 0.35;
            lift = (1 - k) * 2.2;
          }
        }
        q.setFromAxisAngle(up, t * 2.4 + i);
        m.compose(p.set(c.x, base[i] + 1.1 + Math.sin(t * 2 + i) * 0.15 + lift, c.z), q, s.setScalar(k));
        im.setMatrixAt(i, m);
      });
      im.instanceMatrix.needsUpdate = true;
    },
    pop(i) {
      popping.set(i, 0.35);
    },
  };
}

/* ------------------------------------------------------- mission markers */

export interface MarkerView extends THREE.Group {
  update(t: number, active: MissionKey | null): void;
}

/** Glowing yellow ring with a floating badge, one per mission start. */
export function missionMarkers(): MarkerView {
  const g = new THREE.Group() as MarkerView;
  const items: { key: MissionKey; ring: THREE.Mesh; badge: THREE.Sprite; y: number }[] = [];
  for (const m of MISSIONS) {
    const y = heightAt(...m.start);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.6, 2.2, 32).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#facc15', transparent: true, opacity: 0.85, depthWrite: false }),
    );
    ring.position.set(m.start[0], y + 0.08, m.start[1]);
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTexture(m.emoji), transparent: true, depthWrite: false }));
    badge.scale.set(2.2, 2.2, 1);
    badge.position.set(m.start[0], y + 3.2, m.start[1]);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.6, 6, 20, 1, true),
      new THREE.MeshBasicMaterial({ color: '#fde68a', transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }),
    );
    beam.position.set(m.start[0], y + 3, m.start[1]);
    ring.add(beam);
    beam.position.set(0, 3, 0);
    g.add(ring, badge);
    items.push({ key: m.key, ring, badge, y });
  }
  g.update = (t, active) => {
    for (const it of items) {
      const show = active === null;
      it.ring.visible = it.badge.visible = show;
      it.ring.scale.setScalar(1 + Math.sin(t * 3) * 0.06);
      it.badge.position.y = it.y + 3.2 + Math.sin(t * 2) * 0.25;
    }
  };
  return g;
}

function badgeTexture(emoji: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#facc15';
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

/** A floating badge over the current target (delivery drop, next shape, next lantern). */
export function targetPin(): THREE.Group & { place(x: number, z: number, show: boolean, t: number): void } {
  const g = new THREE.Group() as THREE.Group & { place(x: number, z: number, show: boolean, t: number): void };
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.7, 1.4, 4).rotateX(Math.PI), new THREE.MeshBasicMaterial({ color: '#facc15' }));
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.5, 0.5, 30, 10, 1, true),
    new THREE.MeshBasicMaterial({ color: '#fde047', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }),
  );
  beam.position.y = 15;
  g.add(cone, beam);
  g.place = (x, z, show, t) => {
    g.visible = show;
    if (!show) return;
    const y = heightAt(x, z);
    g.position.set(x, y + 4 + Math.sin(t * 3) * 0.3, z);
    cone.rotation.y = t * 2;
    beam.position.y = 15 - 4;
  };
  return g;
}

/* -------------------------------------------------------- twisted shapes */

export interface ShapesView extends THREE.Group {
  update(t: number, fixed: Set<number>, active: boolean): void;
}

/** Orange twisted knots on little posts; once fixed they turn into tidy indigo cubes. */
export function twistedShapes(): ShapesView {
  const g = new THREE.Group() as ShapesView;
  const knotMat = lambert('#f97316', { emissive: '#c2410c', emissiveIntensity: 0.5, flatShading: true });
  const fixedMat = lambert('#4f46e5', { emissive: '#312e81', emissiveIntensity: 0.4 });
  const posts = new THREE.Group();
  const items = ERROR_SPOTS.map(([x, z]) => {
    const y = heightAt(x, z);
    const post = mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.4, 6), lambert('#71717a'));
    post.position.set(x, y + 0.7, z);
    const knot = mesh(new THREE.TorusKnotGeometry(0.45, 0.16, 60, 8, 2, 3), knotMat);
    knot.position.set(x, y + 2, z);
    const cube = mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), fixedMat);
    cube.position.set(x, y + 2, z);
    cube.visible = false;
    posts.add(post);
    g.add(knot, cube);
    return { knot, cube, y };
  });
  g.add(bake(posts));
  g.update = (t, fixed, active) => {
    items.forEach((it, i) => {
      const done = fixed.has(i);
      it.knot.visible = !done;
      it.cube.visible = done;
      it.knot.rotation.set(t * 1.7 + i, t * 2.3, 0);
      const s = active && !done ? 1.25 + Math.sin(t * 6) * 0.12 : 1;
      it.knot.scale.setScalar(s);
      it.cube.rotation.y = t * 0.8;
      it.knot.position.y = it.y + 2 + Math.sin(t * 2 + i) * 0.15;
    });
  };
  return g;
}

/** The tile parcel the rider carries during the delivery mission. */
export function parcelMesh(): THREE.Group {
  const g = new THREE.Group();
  const box = mesh(new THREE.BoxGeometry(0.75, 0.55, 0.75), lambert('#d6a565'));
  const tape = mesh(new THREE.BoxGeometry(0.77, 0.08, 0.2), lambert('#4f46e5'));
  tape.position.y = 0.24;
  const tile = mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), lambert('#a5b4fc'));
  tile.position.y = 0.31;
  g.add(box, tape, tile);
  return bake(g);
}

/* ----------------------------------------------------------- street lamps */

export interface LampsView extends THREE.Group {
  setNight(n: number): void;
}

/** Lamps along the promenade from the plaza to the bridge. */
export function promenadeLamps(): LampsView {
  const g = new THREE.Group() as LampsView;
  const glowTex = glowTexture();
  // All lamps brighten together, so they share one bulb material.
  const mat = lambert('#fef3c7', { emissive: '#ffd27a', emissiveIntensity: 1 });
  const glows: THREE.Sprite[] = [];
  for (let z = 60; z < BRIDGE.z0 - 4; z += 34) {
    for (const sx of [-1, 1]) {
      const x = sx * 8.2;
      const y = heightAt(x, z);
      const pole = mesh(new THREE.CylinderGeometry(0.09, 0.12, 4, 6), lambert('#3f3f46'));
      pole.position.set(x, y + 2, z);
      const bulb = mesh(new THREE.SphereGeometry(0.32, 10, 8), mat, false);
      bulb.position.set(x, y + 4.1, z);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.setScalar(5);
      glow.position.copy(bulb.position);
      glows.push(glow);
      g.add(pole, bulb, glow);
    }
  }
  bake(g);
  g.setNight = (n) => {
    mat.emissiveIntensity = n * 1.8;
    for (const s of glows) {
      s.material.opacity = n * 0.75;
      s.visible = n > 0.01;
    }
  };
  return g;
}
