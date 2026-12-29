/**
 * Draws the hanok village island and the stone bridge: painted ground, houses with curved tile
 * roofs, stone walls, the gate, a pavilion by the lotus pond, jar terrace, sotdae poles,
 * cheongsachorong lanterns, pines and cherry trees, and a few moored boats. Procedural only.
 */
import * as THREE from 'three';
import {
  BACK_HILL, BRIDGE, HANOK, POND, SEA_LEVEL, deckHeight, hanokCoast, hanokHeightAt, pondInside,
 type Box,
} from './island';
import { bake } from './batch';
import { HOUSE_HX, HOUSE_HZ, type Village } from './village';

export interface Animated {
  update(t: number, dt: number): void;
}

export interface VillageView {
  group: THREE.Group;
  ground: THREE.Mesh;
  animated: Animated[];
  /** 0..1 night strength: windows and lit lanterns glow. */
  setNight(n: number): void;
  setLantern(i: number, lit: boolean): void;
}

const GROUND_HALF = 205;
const ROOF = '#3f4650';
const WOOD = '#8a5a35';
const PLASTER = '#f6f0e2';
const STONE = '#cbbfa8';

function lambert(color: string, extra: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color, ...extra });
}
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadows = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = shadows;
  m.receiveShadow = true;
  return m;
}
const H = (x: number, z: number) => hanokHeightAt(x, z);

/* ---------------------------------------------------------------- ground */

function paintVillage(v: Village, size: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const px = size / (GROUND_HALF * 2);
  const tx = (x: number) => (x - HANOK.x + GROUND_HALF) * px;
  const tz = (z: number) => (z - HANOK.z + GROUND_HALF) * px;
  const coast = (shrink: number) => {
    g.beginPath();
    for (let i = 0; i <= 120; i++) {
      const th = (i / 120) * Math.PI * 2;
      const r = hanokCoast(th) - shrink;
      const x = HANOK.x + r * Math.cos(th);
      const z = HANOK.z - r * Math.sin(th);
      if (i === 0) g.moveTo(tx(x), tz(z));
      else g.lineTo(tx(x), tz(z));
    }
    g.closePath();
  };
  g.fillStyle = '#9ed8e6';
  g.fillRect(0, 0, size, size);
  coast(-10);
  g.fillStyle = '#bfe6e6';
  g.fill();
  coast(0);
  g.fillStyle = '#f1e3c2';
  g.fill();
  coast(9);
  g.fillStyle = '#b9dc9c';
  g.fill();
  // Back hill forest.
  const grad = g.createRadialGradient(tx(BACK_HILL.x), tz(BACK_HILL.z), 0, tx(BACK_HILL.x), tz(BACK_HILL.z), 70 * px);
  grad.addColorStop(0, '#86b978');
  grad.addColorStop(1, 'rgba(134, 185, 120, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  // Packed-earth lanes with a lighter centre.
  g.lineCap = 'round';
  for (const [extra, col] of [[1.4, '#cdb68e'], [0, '#e2cfa8']] as const) {
    g.strokeStyle = col;
    for (const l of v.lanes) {
      g.lineWidth = (l.width + extra) * px;
      g.beginPath();
      g.moveTo(tx(l.a[0]), tz(l.a[1]));
      g.lineTo(tx(l.b[0]), tz(l.b[1]));
      g.stroke();
    }
  }
  // Yards inside each wall: swept earth.
  g.fillStyle = '#e8d9b8';
  for (const h of v.houses) g.fillRect(tx(h.x - h.hx - 1), tz(h.z - h.hz - 1.5), (h.hx + 1) * 2 * px, (h.hz + 3.7) * px * 2 - 4.4 * px);
  g.fillStyle = '#dcc79f';
  g.beginPath();
  g.arc(tx(v.yard.x), tz(v.yard.z), v.yard.r * px, 0, Math.PI * 2);
  g.fill();
  // Pond rim and water.
  g.fillStyle = '#a89c86';
  g.beginPath();
  g.ellipse(tx(POND.x), tz(POND.z), (POND.rx + 1.2) * px, (POND.rz + 1.2) * px, 0, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#6fb7c4';
  g.beginPath();
  g.ellipse(tx(POND.x), tz(POND.z), POND.rx * px, POND.rz * px, 0, 0, Math.PI * 2);
  g.fill();
  // Stepping stones in front of the gate.
  g.fillStyle = '#d6cdbb';
  for (let z = 520; z < 534; z += 3) g.fillRect(tx(-2.5), tz(z), 5 * px, 1.6 * px);
  return c;
}

function villageGround(v: Village, anisotropy: number, lowPower: boolean): THREE.Mesh {
  const segs = lowPower ? 150 : 220;
  const geo = new THREE.PlaneGeometry(GROUND_HALF * 2, GROUND_HALF * 2, segs, segs);
  geo.rotateX(-Math.PI / 2);
  geo.translate(HANOK.x, 0, HANOK.z);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const y = H(pos.getX(i), pos.getZ(i));
    // Sink the sea floor a little so it never fights the city island's ground under the water.
    pos.setY(i, y < SEA_LEVEL ? y - 0.3 : y);
  }
  geo.computeVertexNormals();
  const tex = new THREE.CanvasTexture(paintVillage(v, lowPower ? 1024 : 2048));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
  m.receiveShadow = true;
  m.name = 'village-ground';
  return m;
}

/* ------------------------------------------------------------------ roof */

/**
 * A tiled hip-and-gable roof with the gently curved ridge and upturned eave corners of a hanok,
 * as one grid surface. Size covers (hx, hz) half extents; y = 0 at the eaves.
 */
export function roofGeometry(hx: number, hz: number, rise: number): THREE.BufferGeometry {
  const nu = 24;
  const nv = 12;
  const geo = new THREE.PlaneGeometry(2, 2, nu, nv);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i);
    const v = pos.getY(i);
    // Concave slope from the ridge to the eave, ridge sagging slightly in the middle.
    const across = 1 - Math.abs(v);
    const ridgeSag = 1 - 0.06 * (1 - u * u);
    let y = rise * Math.pow(across, 1.6) * ridgeSag;
    // Hip ends slope down too, then the corners lift (cheoma curve).
    const end = Math.max(0, Math.abs(u) - 0.72) / 0.28;
    y *= 1 - end * end * 0.55 * across;
    const lift = Math.pow(Math.abs(u), 6) * 0.55 + Math.pow(Math.abs(v), 6) * 0.12 * Math.pow(Math.abs(u), 2);
    y += lift * rise * 0.32;
    pos.setXYZ(i, u * hx, y, -v * hz);
  }
  geo.computeVertexNormals();
  return geo;
}

function tileTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#555c66';
  g.fillRect(0, 0, 128, 128);
  for (let x = 0; x < 128; x += 16) {
    const grad = g.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, '#3a4048');
    grad.addColorStop(0.5, '#6b737e');
    grad.addColorStop(1, '#3a4048');
    g.fillStyle = grad;
    g.fillRect(x + 1, 0, 14, 128);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(6, 3);
  return t;
}

/** Wooden frame, paper lattice doors and windows on white plaster. */
function wallTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = PLASTER;
  g.fillRect(0, 0, 256, 96);
  g.fillStyle = WOOD;
  g.fillRect(0, 0, 256, 7);
  g.fillRect(0, 89, 256, 7);
  for (const x of [0, 62, 125, 188, 250]) g.fillRect(x, 0, 7, 96);
  // Lattice paper doors in the two middle bays.
  for (const x0 of [72, 135, 198]) {
    g.fillStyle = '#fbf4dc';
    g.fillRect(x0, 14, 44, 70);
    g.strokeStyle = '#9a6a42';
    g.lineWidth = 2;
    g.strokeRect(x0, 14, 44, 70);
    g.lineWidth = 1.2;
    for (let x = x0 + 7; x < x0 + 44; x += 7.3) {
      g.beginPath();
      g.moveTo(x, 14);
      g.lineTo(x, 84);
      g.stroke();
    }
    for (let y = 22; y < 84; y += 9) {
      g.beginPath();
      g.moveTo(x0, y);
      g.lineTo(x0 + 44, y);
      g.stroke();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
/** Only the paper doors light up at night. */
function wallGlowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = '#000000';
  g.fillRect(0, 0, 256, 96);
  g.fillStyle = '#ffffff';
  for (const x0 of [72, 135, 198]) g.fillRect(x0 + 2, 16, 40, 66);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ---------------------------------------------------------------- houses */

function houses(v: Village): { group: THREE.Group; windows: THREE.MeshLambertMaterial } {
  const group = new THREE.Group();
  group.name = 'houses';
  const n = v.houses.length;
  const W = HOUSE_HX * 2 - 3;
  const D = HOUSE_HZ * 2 - 3;
  const windows = lambert('#ffffff', { map: wallTexture(), emissiveMap: wallGlowTexture(), emissive: '#ffb347', emissiveIntensity: 0 });
  const base = new THREE.InstancedMesh(new THREE.BoxGeometry(W + 1.4, 0.9, D + 1.4).translate(0, 0.45, 0), lambert(STONE), n);
  const walls = new THREE.InstancedMesh(new THREE.BoxGeometry(W, 2.6, D).translate(0, 0.9 + 1.3, 0), windows, n);
  const roofMat = lambert('#ffffff', { map: tileTexture(), side: THREE.DoubleSide });
  const roof = new THREE.InstancedMesh(roofGeometry(HOUSE_HX + 0.6, HOUSE_HZ + 0.8, 3.1).translate(0, 3.35, 0), roofMat, n);
  const ridge = new THREE.InstancedMesh(new THREE.BoxGeometry(W - 1, 0.45, 0.6).translate(0, 3.35 + 3.0, 0), lambert('#2f343b'), n);
  // Posts at the corners of the open veranda (maru) side.
  const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.2, 0.22, 2.6, 8).translate(0, 0.9 + 1.3, 0), lambert(WOOD), n * 4);
  const m = new THREE.Matrix4();
  const p = new THREE.Matrix4();
  const col = new THREE.Color();
  const tints = ['#ffffff', '#f4efe6', '#ece6da'];
  v.houses.forEach((h, i) => {
    const y = H(h.x, h.z) - 0.1;
    m.makeRotationY(h.facing === 1 ? 0 : Math.PI).setPosition(h.x, y, h.z);
    base.setMatrixAt(i, m);
    walls.setMatrixAt(i, m);
    walls.setColorAt(i, col.set(tints[h.tint]));
    roof.setMatrixAt(i, m);
    roof.setColorAt(i, col.set(h.tint === 1 ? '#e2e6ea' : '#ffffff'));
    ridge.setMatrixAt(i, m);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz], k) => {
      p.makeTranslation(sx * (W / 2 + 0.5), 0, sz * (D / 2 + 0.5));
      posts.setMatrixAt(i * 4 + k, m.clone().multiply(p));
    });
  });
  for (const im of [base, walls, roof, ridge, posts]) {
    im.castShadow = true;
    im.receiveShadow = true;
    group.add(im);
  }
  return { group, windows };
}

function stoneWalls(v: Village): THREE.Group {
  const group = new THREE.Group();
  const n = v.walls.length;
  const wall = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1.25, 1).translate(0, 0.62, 0), lambert('#d9cfbc'), n);
  const cap = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.3, 1).translate(0, 1.38, 0), lambert(ROOF), n);
  const m = new THREE.Matrix4();
  v.walls.forEach((w, i) => {
    const y = Math.min(H(w.x - w.hx, w.z), H(w.x + w.hx, w.z), H(w.x, w.z)) - 0.15;
    m.makeScale(w.hx * 2, 1, Math.max(0.5, w.hz * 2)).setPosition(w.x, y, w.z);
    wall.setMatrixAt(i, m);
    m.makeScale(w.hx * 2 + 0.3, 1, Math.max(0.5, w.hz * 2) + 0.5).setPosition(w.x, y, w.z);
    cap.setMatrixAt(i, m);
  });
  for (const im of [wall, cap]) {
    im.castShadow = true;
    im.receiveShadow = true;
    group.add(im);
  }
  return group;
}

/** Tall gate (솟을대문 style) in the village wall, with a little roof of its own. */
function gate(v: Village): THREE.Group {
  const g = new THREE.Group();
  const y = H(v.gate.x, v.gate.z);
  const wood = lambert(WOOD);
  for (const sx of [-1, 1]) {
    const post = mesh(new THREE.BoxGeometry(0.6, 4.4, 0.6), wood);
    post.position.set(sx * (v.gate.opening + 0.3), 2.2, 0);
    const side = mesh(new THREE.BoxGeometry(v.gate.width - v.gate.opening - 0.6, 2.8, 2), lambert(PLASTER));
    side.position.set(sx * ((v.gate.width + v.gate.opening) / 2 + 0.3), 1.4, 0);
    const door = mesh(new THREE.BoxGeometry(v.gate.opening - 0.3, 3.2, 0.15), lambert('#9b6b43'));
    door.position.set(sx * (v.gate.opening + 0.25), 1.6, 1.2);
    door.rotation.y = sx * 1.4;
    door.position.x = sx * (v.gate.opening + 0.05) - sx * 0.1;
    g.add(post, side, door);
  }
  const beam = mesh(new THREE.BoxGeometry(v.gate.opening * 2 + 1.6, 0.5, 0.7), wood);
  beam.position.y = 4.2;
  const roof = mesh(roofGeometry(v.gate.width + 1.2, 2.4, 1.9), lambert('#ffffff', { map: tileTexture(), side: THREE.DoubleSide }));
  roof.position.y = 4.45;
  const sign = mesh(new THREE.BoxGeometry(2.4, 0.8, 0.12), lambert('#1f2a44'));
  sign.position.set(0, 3.55, 0.42);
  const signText = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 0.7), new THREE.MeshBasicMaterial({ map: textTexture('한옥 마을', '#fcd34d', '#1f2a44'), transparent: true }));
  signText.position.set(0, 3.55, 0.49);
  g.add(beam, roof, sign, signText);
  bake(g);
  g.name = 'gate';
  g.position.set(v.gate.x, y - 0.05, v.gate.z);
  return g;
}

function textTexture(text: string, color: string, bg: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 80;
  const g = c.getContext('2d')!;
  g.fillStyle = bg;
  g.fillRect(0, 0, 256, 80);
  g.fillStyle = color;
  g.font = '700 44px Pretendard, "Malgun Gothic", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(text, 128, 42);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Pavilion (정자) on ground of height `y`: raised floor, four red columns, a roof with lifted corners. */
export function pavilion(p: Box, y: number): THREE.Group {
  const g = new THREE.Group();
  const floor = mesh(new THREE.BoxGeometry(p.hx * 2, 0.4, p.hz * 2), lambert('#a87b52'));
  floor.position.y = 1.0;
  const stone = mesh(new THREE.BoxGeometry(p.hx * 2 + 0.6, 0.8, p.hz * 2 + 0.6), lambert(STONE));
  stone.position.y = 0.4;
  g.add(floor, stone);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = mesh(new THREE.CylinderGeometry(0.25, 0.28, 3.4, 10), lambert('#b4432f'));
      col.position.set(sx * (p.hx - 0.5), 2.9, sz * (p.hz - 0.5));
      g.add(col);
    }
    const rail = mesh(new THREE.BoxGeometry(0.15, 0.6, p.hz * 2 - 1), lambert('#b4432f'));
    rail.position.set(sx * (p.hx - 0.5), 1.5, 0);
    g.add(rail);
  }
  const beam = mesh(new THREE.BoxGeometry(p.hx * 2, 0.4, p.hz * 2), lambert('#2f6b5e'));
  beam.position.y = 4.6;
  const roof = mesh(roofGeometry(p.hx + 1.8, p.hz + 1.8, 2.8), lambert('#ffffff', { map: tileTexture(), side: THREE.DoubleSide }));
  roof.position.y = 4.8;
  const top = mesh(new THREE.SphereGeometry(0.4, 10, 8), lambert('#2f343b'));
  top.position.y = 7.6;
  g.add(beam, roof, top);
  bake(g);
  g.name = 'pavilion';
  g.position.set(p.x, y - 0.05, p.z);
  return g;
}

function pond(): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  const water = new THREE.Mesh(
    new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: '#5fb2c2', shininess: 90, specular: '#ffffff', transparent: true, opacity: 0.88 }),
  );
  water.scale.set(POND.rx + 0.2, 1, POND.rz + 0.2);
  water.position.set(POND.x, H(POND.x + POND.rx + 2, POND.z) - 0.35, POND.z);
  water.receiveShadow = true;
  g.add(water);
  // Lotus pads and a few pink flowers.
  const pad = new THREE.CircleGeometry(0.8, 10).rotateX(-Math.PI / 2);
  const padMat = lambert('#3f9b4f', { side: THREE.DoubleSide });
  const flowerMat = lambert('#f9a8d4');
  const flowers: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const a = i * 2.4;
    const r = 0.35 + ((i * 37) % 10) / 16;
    const x = POND.x + Math.cos(a) * POND.rx * r * 0.85;
    const z = POND.z + Math.sin(a) * POND.rz * r * 0.85;
    if (pondInside(x, z) < 1.2) continue;
    const p = new THREE.Mesh(pad, padMat);
    p.position.set(x, water.position.y + 0.03, z);
    p.scale.setScalar(0.7 + (i % 3) * 0.25);
    g.add(p);
    if (i % 3 === 0) {
      const f = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), flowerMat);
      f.position.set(x, water.position.y + 0.3, z);
      flowers.push(f);
      g.add(f);
    }
  }
  // An arched stone footbridge across the pond's narrow middle (decorative).
  const arch = new THREE.Mesh(new THREE.TorusGeometry(3.2, 0.5, 6, 18, Math.PI), lambert('#d6cdbb'));
  arch.scale.set(1, 0.55, 2.6);
  arch.position.set(POND.x, water.position.y - 0.1, POND.z);
  arch.castShadow = true;
  g.add(arch);
  bake(g, { keep: flowers });
  g.update = (t) => flowers.forEach((f, i) => (f.position.y = water.position.y + 0.3 + Math.sin(t * 1.5 + i) * 0.04));
  return g;
}

/** Jar terrace (장독대): a stone platform with brown onggi jars of a few sizes. */
function jars(v: Village): THREE.Group {
  const g = new THREE.Group();
  const jar = new THREE.SphereGeometry(0.55, 12, 10);
  const lid = new THREE.CylinderGeometry(0.32, 0.4, 0.14, 12);
  const brown = lambert('#6b3f22');
  const dark = lambert('#4a2a16');
  for (const j of v.jars) {
    const y = H(j.x, j.z);
    const plat = mesh(new THREE.BoxGeometry(j.hx * 2, 0.35, j.hz * 2), lambert(STONE));
    plat.position.set(j.x, y + 0.1, j.z);
    g.add(plat);
    for (let k = 0; k < 5; k++) {
      const s = [1, 0.8, 1.15, 0.7, 0.9][k];
      const jx = j.x - j.hx + 0.6 + (k % 3) * ((j.hx * 2 - 1.2) / 2);
      const jz = j.z + (k < 3 ? -0.5 : 0.55);
      const body = mesh(jar, brown);
      body.scale.set(s, s * 1.1, s);
      body.position.set(jx, y + 0.3 + 0.55 * s, jz);
      const top = mesh(lid, dark);
      top.scale.setScalar(s);
      top.position.set(jx, y + 0.3 + 1.15 * s, jz);
      g.add(body, top);
    }
  }
  return bake(g);
}

/** Sotdae: a tall wooden pole with a small carved bird on top. */
function sotdae(v: Village): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  const birds: THREE.Object3D[] = [];
  for (const s of v.sotdae) {
    const y = H(s.x, s.z);
    const h = 6 + ((s.x * 7 + s.z) % 3);
    const pole = mesh(new THREE.CylinderGeometry(0.1, 0.14, h, 6), lambert('#9a7b5c'));
    pole.position.set(s.x, y + h / 2, s.z);
    const bird = new THREE.Group();
    const body = mesh(new THREE.CapsuleGeometry(0.18, 0.5, 4, 8).rotateX(Math.PI / 2), lambert('#c9a77c'));
    const head = mesh(new THREE.SphereGeometry(0.17, 8, 6), lambert('#c9a77c'));
    head.position.set(0, 0.12, 0.42);
    const beak = mesh(new THREE.ConeGeometry(0.06, 0.2, 5).rotateX(Math.PI / 2), lambert('#e9b949'));
    beak.position.set(0, 0.1, 0.6);
    bird.add(body, head, beak);
    bird.position.set(s.x, y + h + 0.15, s.z);
    bird.rotation.y = (s.x * 3) % 6.28;
    birds.push(bake(bird));
    g.add(pole, bird);
  }
  bake(g, { keep: birds });
  g.update = (t) => birds.forEach((b, i) => (b.rotation.z = Math.sin(t * 0.8 + i) * 0.05));
  return g;
}

/** Old zelkova tree in the village yard. */
function bigTree(v: Village): THREE.Group {
  const g = new THREE.Group();
  const y = H(v.bigTree.x, v.bigTree.z);
  const trunk = mesh(new THREE.CylinderGeometry(0.7, 1.1, 5, 8), lambert('#7a5a3f'));
  trunk.position.y = 2.5;
  g.add(trunk);
  const leaf = lambert('#5f9f55', { flatShading: true });
  // Named so the story can thin the leaves out while someone sits up in the tree.
  leaf.name = 'big-tree-leaf';
  for (const [x, yy, z, r] of [[0, 7, 0, 4.2], [2.6, 6, 1.2, 2.8], [-2.4, 6.3, -1, 3], [0.6, 8.6, -1.4, 2.6], [-1, 6, 2.4, 2.4]]) {
    const b = mesh(new THREE.IcosahedronGeometry(r, 1), leaf);
    b.position.set(x, yy, z);
    g.add(b);
  }
  const rope = mesh(new THREE.TorusGeometry(1.15, 0.08, 5, 18).rotateX(Math.PI / 2), lambert('#f5e7c6'));
  rope.position.y = 2.2;
  g.add(rope);
  bake(g);
  g.position.set(v.bigTree.x, y - 0.1, v.bigTree.z);
  return g;
}

/** Pines (layered dark green, red trunks) and cherry trees in blossom. */
function villageTrees(v: Village): THREE.Group {
  const group = new THREE.Group();
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const pineTrunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.3, 3.4, 6).translate(0, 1.7, 0), lambert('#a4573a'), v.pines.length);
  const tiers = [
    new THREE.InstancedMesh(new THREE.ConeGeometry(1.9, 1.3, 7).translate(0.4, 3.1, 0), lambert('#3d7a4a', { flatShading: true }), v.pines.length),
    new THREE.InstancedMesh(new THREE.ConeGeometry(1.5, 1.2, 7).translate(-0.3, 4.0, 0.2), lambert('#468a52', { flatShading: true }), v.pines.length),
    new THREE.InstancedMesh(new THREE.ConeGeometry(1.0, 1.1, 7).translate(0.1, 4.8, 0), lambert('#52985c', { flatShading: true }), v.pines.length),
  ];
  v.pines.forEach((t, i) => {
    q.setFromAxisAngle(up, (t.x * 11 + t.z * 5) % 6.28);
    m.compose(p.set(t.x, t.y - 0.1, t.z), q, s.setScalar(t.scale));
    pineTrunk.setMatrixAt(i, m);
    for (const tier of tiers) tier.setMatrixAt(i, m);
  });
  const ch = v.cherries;
  const cTrunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.16, 0.24, 2, 6).translate(0, 1, 0), lambert('#6e4b3a'), ch.length);
  const bloom = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.6, 1).translate(0, 2.9, 0), lambert('#ffffff', { flatShading: true }), ch.length * 2);
  const col = new THREE.Color();
  ch.forEach((t, i) => {
    q.setFromAxisAngle(up, (t.z * 3) % 6.28);
    m.compose(p.set(t.x, t.y - 0.1, t.z), q, s.setScalar(t.scale));
    cTrunk.setMatrixAt(i, m);
    bloom.setMatrixAt(i * 2, m);
    bloom.setColorAt(i * 2, col.set('#f9c5d8'));
    m.compose(p.set(t.x + 0.9 * t.scale, t.y + 0.5, t.z + 0.4), q, s.setScalar(t.scale * 0.65));
    bloom.setMatrixAt(i * 2 + 1, m);
    bloom.setColorAt(i * 2 + 1, col.set('#fbd7e4'));
  });
  for (const im of [pineTrunk, ...tiers, cTrunk, bloom]) {
    im.castShadow = true;
    im.receiveShadow = true;
    group.add(im);
  }
  return group;
}

/** Cheongsachorong: red-over-blue lanterns on wooden posts. They glow when lit at night. */
function lanterns(v: Village): { group: THREE.Group & Animated; mats: THREE.MeshLambertMaterial[]; glows: THREE.Sprite[] } {
  const group = new THREE.Group() as THREE.Group & Animated;
  const mats: THREE.MeshLambertMaterial[] = [];
  const glows: THREE.Sprite[] = [];
  const glowTex = glowTexture();
  const post = new THREE.CylinderGeometry(0.1, 0.13, 3.2, 6);
  const arm = new THREE.BoxGeometry(0.9, 0.1, 0.1);
  const red = new THREE.CylinderGeometry(0.36, 0.36, 0.42, 10);
  const blue = new THREE.CylinderGeometry(0.36, 0.3, 0.4, 10);
  const lanternsAt: THREE.Group[] = [];
  const posts = new THREE.Group();
  for (const l of v.lanterns) {
    const g = new THREE.Group();
    const y = H(l.x, l.z);
    const p = mesh(post, lambert('#6b4a32'));
    p.position.y = 1.6;
    const a = mesh(arm, lambert('#6b4a32'));
    a.position.set(0.4, 3.1, 0);
    const lantern = new THREE.Group();
    const redMat = lambert('#d33a2c', { emissive: '#ff5a3c', emissiveIntensity: 0 });
    const blueMat = lambert('#2f5bb7', { emissive: '#5b8cff', emissiveIntensity: 0 });
    mats.push(redMat, blueMat);
    const top = mesh(red, redMat, false);
    top.position.y = 0.2;
    const bottom = mesh(blue, blueMat, false);
    bottom.position.y = -0.2;
    const tassel = mesh(new THREE.ConeGeometry(0.08, 0.35, 5), lambert('#f59e0b'), false);
    tassel.position.y = -0.58;
    tassel.rotation.x = Math.PI;
    lantern.add(top, bottom, tassel);
    lantern.position.set(0.8, 2.6, 0);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: '#ffb36b', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    glow.scale.setScalar(4.5);
    glow.position.set(0.8, 2.6, 0);
    glow.visible = false;
    glows.push(glow);
    g.add(lantern, glow);
    g.position.set(l.x, y - 0.05, l.z);
    g.rotation.y = (l.x > 0 ? 0 : Math.PI);
    lanternsAt.push(lantern);
    const stand = new THREE.Group();
    stand.add(p, a);
    stand.position.copy(g.position);
    stand.rotation.copy(g.rotation);
    posts.add(stand);
    group.add(g);
  }
  group.add(bake(posts));
  group.update = (t) => lanternsAt.forEach((l, i) => (l.rotation.z = Math.sin(t * 1.2 + i) * 0.06));
  return { group, mats, glows };
}

export function glowTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* ---------------------------------------------------------------- bridge */

/** The stone bridge: a deck that follows deckHeight, low parapets with posts, piers into the sea. */
function bridge(): THREE.Group {
  const g = new THREE.Group();
  const len = BRIDGE.z1 - BRIDGE.z0;
  const segs = 40;
  const deck = new THREE.PlaneGeometry(BRIDGE.half * 2, len, 2, segs);
  deck.rotateX(-Math.PI / 2);
  const pos = deck.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i) + BRIDGE.z0 + len / 2;
    pos.setXYZ(i, pos.getX(i) + BRIDGE.x, deckHeight(z) + 0.02, z);
  }
  deck.computeVertexNormals();
  const deckTex = (() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const x = c.getContext('2d')!;
    x.fillStyle = '#d8cfbf';
    x.fillRect(0, 0, 64, 64);
    x.strokeStyle = '#b9ae99';
    x.lineWidth = 2;
    for (let i = 0; i <= 64; i += 16) {
      x.beginPath();
      x.moveTo(0, i);
      x.lineTo(64, i);
      x.stroke();
    }
    x.beginPath();
    x.moveTo(32, 0);
    x.lineTo(32, 64);
    x.stroke();
    const t = new THREE.CanvasTexture(x.canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 40);
    return t;
  })();
  const deckMesh = new THREE.Mesh(deck, lambert('#ffffff', { map: deckTex }));
  deckMesh.receiveShadow = true;
  deckMesh.name = 'bridge-deck';
  g.add(deckMesh);
  // Slab underneath so the deck has thickness.
  const under = deck.clone();
  under.translate(0, -0.9, 0);
  g.add(new THREE.Mesh(under, lambert('#a99f8d', { side: THREE.DoubleSide })));
  const stone = lambert('#cfc5b2');
  const cap = lambert('#8c8170');
  for (const sx of [-1, 1]) {
    for (let k = 0; k < segs; k++) {
      const z0 = BRIDGE.z0 + (k / segs) * len;
      const z1 = BRIDGE.z0 + ((k + 1) / segs) * len;
      const y0 = deckHeight(z0);
      const y1 = deckHeight(z1);
      const seg = mesh(new THREE.BoxGeometry(0.5, 0.9, z1 - z0 + 0.05), stone);
      seg.position.set(BRIDGE.x + sx * (BRIDGE.half - 0.25), (y0 + y1) / 2 + 0.45, (z0 + z1) / 2);
      seg.rotation.x = -Math.atan2(y1 - y0, z1 - z0);
      g.add(seg);
      if (k % 4 === 0) {
        const post = mesh(new THREE.BoxGeometry(0.75, 1.5, 0.75), cap);
        post.position.set(BRIDGE.x + sx * (BRIDGE.half - 0.25), y0 + 0.75, z0);
        g.add(post);
      }
    }
  }
  // Piers.
  for (let k = 1; k < 8; k++) {
    const z = BRIDGE.z0 + (k / 8) * len;
    const top = deckHeight(z) - 0.9;
    const h = top + 4;
    const pier = mesh(new THREE.BoxGeometry(BRIDGE.half * 1.6, h, 2.2), lambert('#b7ad9a'));
    pier.position.set(BRIDGE.x, top - h / 2, z);
    g.add(pier);
  }
  // The deck stays its own mesh: clicks on the ground are tested against it by name.
  return bake(g, { keep: [deckMesh] });
}

/** Little wooden boats moored either side of the bridge, bobbing on the swell. */
function boats(): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  const list: THREE.Group[] = [];
  const spots: [number, number, number, string][] = [
    [-28, 455, 0.4, '#c2410c'], [-36, 480, -0.3, '#0e7490'], [30, 470, 2.6, '#a16207'], [44, 448, 2.9, '#be123c'], [-52, 500, 0.9, '#4d7c0f'],
  ];
  for (const [x, z, rot, colr] of spots) {
    const boat = new THREE.Group();
    const hull = mesh(new THREE.CylinderGeometry(1.2, 0.8, 5, 10, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateY(Math.PI / 2), lambert(colr));
    hull.rotation.z = Math.PI;
    hull.scale.set(1, 0.7, 1);
    const seat = mesh(new THREE.BoxGeometry(2, 0.15, 0.6), lambert('#e7d3b0'));
    seat.position.y = 0.05;
    const mast = mesh(new THREE.CylinderGeometry(0.06, 0.06, 3, 5), lambert('#6b4a32'));
    mast.position.y = 1.5;
    const sail = mesh(new THREE.PlaneGeometry(1.4, 2), lambert('#fdf6e3', { side: THREE.DoubleSide }));
    sail.position.set(0, 1.8, 0.7);
    sail.rotation.y = Math.PI / 2;
    boat.add(hull, seat, mast, sail);
    bake(boat);
    boat.position.set(x, SEA_LEVEL + 0.1, z);
    boat.rotation.y = rot;
    list.push(boat);
    g.add(boat);
  }
  g.update = (t) =>
    list.forEach((b, i) => {
      b.position.y = SEA_LEVEL + 0.1 + Math.sin(t * 1.3 + i * 1.7) * 0.12;
      b.rotation.z = Math.sin(t * 1.1 + i) * 0.05;
    });
  return g;
}

export function buildVillageView(v: Village, opts: { anisotropy: number; lowPower: boolean }): VillageView {
  const group = new THREE.Group();
  group.name = 'village';
  const ground = villageGround(v, opts.anisotropy, opts.lowPower);
  const h = houses(v);
  const l = lanterns(v);
  const p = pond();
  const sd = sotdae(v);
  const b = boats();
  group.add(ground, h.group, stoneWalls(v), gate(v), pavilion(v.pavilion, H(v.pavilion.x, v.pavilion.z)), p, jars(v), sd, bigTree(v), villageTrees(v), l.group, bridge(), b);
  const lit = v.lanterns.map(() => false);
  let night = 0;
  const applyLantern = (i: number) => {
    const on = lit[i] ? 0.4 + night * 1.6 : 0;
    l.mats[i * 2].emissiveIntensity = on;
    l.mats[i * 2 + 1].emissiveIntensity = on * 0.8;
    l.glows[i].material.opacity = lit[i] ? night * 0.85 : 0;
    l.glows[i].visible = l.glows[i].material.opacity > 0.01;
  };
  return {
    group,
    ground,
    animated: [p, sd, b, l.group],
    setNight(n) {
      night = n;
      h.windows.emissiveIntensity = n * 1.2;
      lit.forEach((_, i) => applyLantern(i));
    },
    setLantern(i, on) {
      lit[i] = on;
      applyLantern(i);
    },
  };
}
