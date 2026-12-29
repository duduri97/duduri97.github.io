/**
 * Builds the three.js scene for the island: painted ground, sea, sample buildings, trees, clouds,
 * the five project landmarks and the walker. Everything is procedural; no image or model files.
 */
import { tr } from './lang';
import * as THREE from 'three';
import { bake } from './batch';
import { coastRadius } from './sampleData';
import { DEPOT, LANDMARKS, PLAZA_RADIUS, SCALE, SEA_LEVEL, WALKS, heightAt, mainHeightAt, type Island, type Landmark } from './island';

export const GROUND_HALF = 540;
const ACCENT = '#4f46e5';
const USE_COLORS: Record<string, string> = { 주거: '#f6efe4', 상업: '#fde3cc', 업무: '#dfe5ff', 공공: '#d6f3e4' };

export interface Animated {
  update(t: number, dt: number): void;
}

function lambert(color: string, extra: THREE.MeshLambertMaterialParameters = {}): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color, flatShading: true, ...extra });
}
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadows = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = shadows;
  m.receiveShadow = true;
  return m;
}

function at<T extends THREE.Object3D>(o: T, x: number, y: number, z: number): T {
  o.position.set(x, y, z);
  return o;
}

/* ---------------------------------------------------------------- ground */

/** Paints the map for the square window centred on (cx, cz) with half size `half` (world units). */
function paintGround(island: Island, size: number, cx = 0, cz = 0, half = GROUND_HALF): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const px = size / (half * 2);
  const tx = (x: number) => (x - cx + half) * px;
  const tz = (z: number) => (z - cz + half) * px;
  const coast = (shrink: number) => {
    g.beginPath();
    for (let i = 0; i <= 180; i++) {
      const theta = (i / 180) * Math.PI * 2;
      const r = coastRadius(theta) / SCALE - shrink;
      const x = r * Math.cos(theta);
      const z = -r * Math.sin(theta);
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
  g.fillStyle = '#bfe0a2';
  g.fill();
  // Darker green forest over the hill district, lighter meadow patches elsewhere.
  const hill = LANDMARKS.find((l) => l.key === 'map')!;
  const grad = g.createRadialGradient(tx(hill.x), tz(hill.z), 0, tx(hill.x), tz(hill.z), 110 * px);
  grad.addColorStop(0, '#9cc98a');
  grad.addColorStop(1, 'rgba(156, 201, 138, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  g.fillStyle = '#cdeab0';
  for (const p of island.parks) g.fillRect(tx(p.x - p.hx), tz(p.z - p.hz), p.hx * 2 * px, p.hz * 2 * px);
  // Roads with kerbs, centre dashes on the major ones.
  for (const r of island.roads) {
    const w = r.width * px;
    const len = (r.to - r.from) * px;
    const x = r.horizontal ? tx(r.from) : tx(r.at) - w / 2;
    const z = r.horizontal ? tz(r.at) - w / 2 : tz(r.from);
    g.fillStyle = '#e7e2d8';
    if (r.horizontal) g.fillRect(x, z - 2, len, w + 4);
    else g.fillRect(x - 2, z, w + 4, len);
    g.fillStyle = r.major ? '#8d8f99' : '#a3a5ad';
    if (r.horizontal) g.fillRect(x, z, len, w);
    else g.fillRect(x, z, w, len);
    if (r.major) {
      g.strokeStyle = '#f5f5f4';
      g.lineWidth = Math.max(1, px * 0.25);
      g.setLineDash([px * 3, px * 3]);
      g.beginPath();
      if (r.horizontal) {
        g.moveTo(tx(r.from), tz(r.at));
        g.lineTo(tx(r.to), tz(r.at));
      } else {
        g.moveTo(tx(r.at), tz(r.from));
        g.lineTo(tx(r.at), tz(r.to));
      }
      g.stroke();
      g.setLineDash([]);
    }
  }
  // Paved plaza and the footpaths of the island; where they follow a street, the street is enough.
  const PAVE = '#f1eee8';
  g.lineCap = 'round';
  for (const [w, col] of [[5.2, '#ddd7cc'], [4, PAVE]] as const) {
    g.strokeStyle = col;
    g.lineWidth = px * w;
    g.lineJoin = 'round';
    for (const { pts, street } of WALKS) {
      if (street) continue;
      g.beginPath();
      pts.forEach(([x, z]) => g.lineTo(tx(x), tz(z)));
      g.stroke();
    }
  }
  for (const l of [...LANDMARKS, DEPOT]) {
    g.fillStyle = '#ddd7cc';
    g.fillRect(tx(l.x - l.hx - 3.6), tz(l.z - l.hz - 3.6), (l.hx + 3.6) * 2 * px, (l.hz + 3.6) * 2 * px);
    g.fillStyle = PAVE;
    g.fillRect(tx(l.x - l.hx - 3), tz(l.z - l.hz - 3), (l.hx + 3) * 2 * px, (l.hz + 3) * 2 * px);
  }
  g.fillStyle = '#ddd7cc';
  g.beginPath();
  g.arc(tx(0), tz(0), (PLAZA_RADIUS + 0.6) * px, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = PAVE;
  g.beginPath();
  g.arc(tx(0), tz(0), PLAZA_RADIUS * px, 0, Math.PI * 2);
  g.fill();
  // Compass rose inlay in the plaza, in the accent colour.
  g.strokeStyle = 'rgba(79, 70, 229, 0.35)';
  g.lineWidth = px * 0.35;
  for (const r of [PLAZA_RADIUS * 0.62, PLAZA_RADIUS - 1.4]) {
    g.beginPath();
    g.arc(tx(0), tz(0), r * px, 0, Math.PI * 2);
    g.stroke();
  }
  g.fillStyle = 'rgba(79, 70, 229, 0.22)';
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const r = PLAZA_RADIUS - 1.4;
    g.beginPath();
    g.moveTo(tx(Math.cos(a) * r), tz(Math.sin(a) * r));
    g.lineTo(tx(Math.cos(a + 0.5) * 5.5), tz(Math.sin(a + 0.5) * 5.5));
    g.lineTo(tx(Math.cos(a - 0.5) * 5.5), tz(Math.sin(a - 0.5) * 5.5));
    g.closePath();
    g.fill();
  }
  return c;
}

function groundMesh(island: Island, anisotropy: number): THREE.Mesh {
  const segs = 360;
  const geo = new THREE.PlaneGeometry(GROUND_HALF * 2, GROUND_HALF * 2, segs, segs);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  // The city island only: the bridge and the village island have meshes of their own.
  for (let i = 0; i < pos.count; i++) pos.setY(i, mainHeightAt(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const tex = new THREE.CanvasTexture(paintGround(island, 2048));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
  m.receiveShadow = true;
  m.name = 'ground';
  return m;
}

/** Sharper copy of the ground painting over the campus, laid just above the terrain. */
const CAMPUS_HALF = 115;
function campusDecal(island: Island, anisotropy: number, size: number): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(CAMPUS_HALF * 2, CAMPUS_HALF * 2, 92, 92);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i), pos.getZ(i)) + 0.05);
  geo.computeVertexNormals();
  const tex = new THREE.CanvasTexture(paintGround(island, size, 0, 0, CAMPUS_HALF));
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = anisotropy;
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  m.receiveShadow = true;
  m.name = 'campus';
  return m;
}

/* ------------------------------------------------------------- buildings */

function buildingMeshes(island: Island): THREE.Group {
  const group = new THREE.Group();
  group.name = 'buildings';
  const n = island.buildings.length;
  const body = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), lambert('#ffffff'), n);
  const roof = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), lambert('#ffffff'), n);
  const m = new THREE.Matrix4();
  const col = new THREE.Color();
  island.buildings.forEach((b, i) => {
    m.makeScale(b.hx * 2, b.height, b.hz * 2).setPosition(b.x, b.base, b.z);
    body.setMatrixAt(i, m);
    col.set(USE_COLORS[b.use] ?? '#f4f4f5');
    body.setColorAt(i, col);
    m.makeScale(b.hx * 2 + 0.35, 0.35, b.hz * 2 + 0.35).setPosition(b.x, b.base + b.height, b.z);
    roof.setMatrixAt(i, m);
    roof.setColorAt(i, col.multiplyScalar(0.86));
  });
  for (const im of [body, roof]) {
    im.castShadow = true;
    im.receiveShadow = true;
    group.add(im);
  }
  return group;
}

function treeMeshes(island: Island): THREE.Group {
  const group = new THREE.Group();
  const trees = island.trees;
  const cones = trees.filter((t) => t.kind === 0);
  const balls = trees.filter((t) => t.kind === 1);
  const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.18, 0.26, 1.4, 5).translate(0, 0.7, 0), lambert('#9a7458'), trees.length);
  const cone = new THREE.InstancedMesh(new THREE.ConeGeometry(1.25, 3, 7).translate(0, 2.7, 0), lambert('#ffffff'), cones.length);
  const ball = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1.25, 0).translate(0, 2.3, 0), lambert('#ffffff'), balls.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const s = new THREE.Vector3();
  const p = new THREE.Vector3();
  const col = new THREE.Color();
  const greens = ['#6fb36a', '#5ea860', '#86c27a', '#4f9a5c', '#9ccc7e'];
  trees.forEach((t, i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (t.x * 13 + t.z * 7) % 6.28);
    m.compose(p.set(t.x, t.y - 0.1, t.z), q, s.setScalar(t.scale));
    trunk.setMatrixAt(i, m);
  });
  cones.forEach((t, i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (t.x * 5) % 6.28);
    m.compose(p.set(t.x, t.y - 0.1, t.z), q, s.setScalar(t.scale));
    cone.setMatrixAt(i, m);
    cone.setColorAt(i, col.set(greens[i % greens.length]));
  });
  balls.forEach((t, i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), (t.z * 5) % 6.28);
    m.compose(p.set(t.x, t.y - 0.1, t.z), q, s.set(t.scale, t.scale * 0.9, t.scale));
    ball.setMatrixAt(i, m);
    ball.setColorAt(i, col.set(greens[(i + 2) % greens.length]));
  });
  for (const im of [trunk, cone, ball]) {
    im.castShadow = true;
    im.receiveShadow = true;
    group.add(im);
  }
  return group;
}

function clouds(): THREE.Group & Animated {
  const group = new THREE.Group() as THREE.Group & Animated;
  const mat = new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true, transparent: true, opacity: 0.94 });
  const geo = new THREE.IcosahedronGeometry(1, 1);
  for (let i = 0; i < 16; i++) {
    const cloud = new THREE.Group();
    const puffs = 4 + (i % 3);
    for (let k = 0; k < puffs; k++) {
      const puff = new THREE.Mesh(geo, mat);
      const r = 5 + ((i * 7 + k * 3) % 5);
      puff.scale.set(r * 1.3, r * 0.75, r);
      puff.position.set(k * 6 - puffs * 3, ((k * 5) % 3) * 1.5, ((k * 7) % 5) - 2);
      cloud.add(puff);
    }
    const a = (i / 16) * Math.PI * 2;
    const d = 140 + ((i * 53) % 260);
    cloud.position.set(Math.cos(a) * d, 70 + ((i * 17) % 35), Math.sin(a) * d);
    group.add(cloud);
  }
  for (const c of [...group.children]) bake(c);
  group.update = (_t, dt) => {
    for (const c of group.children) {
      c.position.x += dt * 2.2;
      if (c.position.x > 520) c.position.x = -520;
    }
  };
  return group;
}

/* ------------------------------------------------------------- landmarks */

/** Name board texture: number badge + place name, redrawn once the web font is ready. */
function signTexture(l: Landmark): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 144;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const draw = () => {
    const g = c.getContext('2d')!;
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.roundRect(4, 4, c.width - 8, c.height - 8, 30);
    g.fill();
    g.lineWidth = 6;
    g.strokeStyle = '#e4e4e7';
    g.stroke();
    g.fillStyle = ACCENT;
    g.beginPath();
    g.arc(78, 72, 42, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#ffffff';
    g.font = "700 50px 'Pretendard Variable', Pretendard, sans-serif";
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(String(l.no), 78, 75);
    g.fillStyle = '#18181b';
    g.textAlign = 'left';
    g.font = "800 60px 'Pretendard Variable', Pretendard, sans-serif";
    g.fillText(l.place.replace(tr('언덕 위 '), ''), 140, 76);
    tex.needsUpdate = true;
  };
  draw();
  document.fonts?.ready.then(draw).catch(() => undefined);
  return tex;
}

/** Sign, door and windows on the front (+z) face of a landmark at depth `z`. */
function frontFace(g: THREE.Group, l: Landmark, z: number, opts: { windows?: number[]; door?: string; signY?: number; signZ?: number } = {}): void {
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.575), new THREE.MeshBasicMaterial({ map: signTexture(l), transparent: true }));
  sign.position.set(0, opts.signY ?? 4, (opts.signZ ?? z) + 0.08);
  g.add(sign);
  if (opts.door) {
    g.add(at(mesh(new THREE.BoxGeometry(2.4, 2.8, 0.3), lambert(opts.door), false), 0, 1.4, z));
    g.add(at(mesh(new THREE.BoxGeometry(3.2, 0.25, 1.4), lambert('#d4d4d8'), false), 0, 3.0, z + 0.6));
  }
  const glass = new THREE.MeshLambertMaterial({ color: '#c7d2fe', emissive: '#818cf8', emissiveIntensity: 0.25 });
  for (const y of opts.windows ?? []) {
    for (let x = -l.hx + 1.8; x <= l.hx - 1.8 + 0.01; x += 2.6) {
      if (Math.abs(x) < 2.2 && y < 5) continue;
      g.add(at(mesh(new THREE.BoxGeometry(1.5, 1.1, 0.2), glass, false), x, y, z));
    }
  }
}

function base(l: Landmark, h: number, color = '#f4f2fb'): THREE.Mesh {
  const m = mesh(new THREE.BoxGeometry(l.hx * 2, h, l.hz * 2).translate(0, h / 2, 0), lambert(color));
  return m;
}

function controlCentre(l: Landmark): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  g.add(base(l, 9, '#383d52'));
  frontFace(g, l, l.hz, { door: '#a5b4fc', signY: 3.9 });
  const band = mesh(new THREE.BoxGeometry(l.hx * 2 + 0.1, 1.6, l.hz * 2 + 0.1).translate(0, 6.2, 0), new THREE.MeshLambertMaterial({ color: '#6366f1', emissive: '#4f46e5', emissiveIntensity: 0.9 }), false);
  g.add(band);
  const dish = mesh(new THREE.SphereGeometry(2, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), lambert('#e4e4e7'));
  dish.rotation.x = Math.PI * 0.75;
  dish.position.set(l.hx - 4, 10.5, -l.hz + 3);
  g.add(dish);
  g.add(at(mesh(new THREE.CylinderGeometry(0.2, 0.2, 2), lambert('#a1a1aa')), l.hx - 4, 9.8, -l.hz + 3));
  // Open excavation beside the building, on the side of the sea path, showing coloured utility pipes underground.
  const pit = new THREE.Group();
  pit.position.set(l.hx + 7, 0, 4);
  const wallMat = lambert('#e9d8b4');
  for (const [w, d, x, z] of [[12, 0.6, 0, -4], [12, 0.6, 0, 4], [0.6, 8, -6, 0], [0.6, 8, 6, 0]] as const) {
    pit.add(at(mesh(new THREE.BoxGeometry(w, 0.9, d), wallMat), x, 0.45, z));
  }
  pit.add(at(mesh(new THREE.BoxGeometry(11.4, 0.1, 7.4), lambert('#5b4636'), false), 0, 0.12, 0));
  const pipeColors = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#a855f7', '#64748b'];
  pipeColors.forEach((c, i) => {
    const pipe = mesh(new THREE.CylinderGeometry(0.32, 0.32, 13, 10), lambert(c));
    pipe.rotation.z = Math.PI / 2;
    pipe.position.set(0, 0.45 + (i % 2) * 0.2, -3 + i * 1.2);
    pit.add(pipe);
  });
  g.add(pit);
  bake(g, { keep: [band, dish] });
  g.update = (t) => {
    (band.material as THREE.MeshLambertMaterial).emissiveIntensity = 0.75 + Math.sin(t * 2.4) * 0.2;
    dish.rotation.y = t * 0.4;
  };
  return g;
}

function inspectionHouse(l: Landmark): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  g.add(base(l, 6.5, '#f0fdf4'));
  frontFace(g, l, l.hz, { door: '#10b981', windows: [1.6, 5.4] });
  g.add(at(mesh(new THREE.BoxGeometry(l.hx * 2 + 0.6, 0.6, l.hz * 2 + 0.6), lambert('#d9d5ee')), 0, 6.8, 0));
  // Big green check sign on the roof.
  const check = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: '#10b981', emissive: '#059669', emissiveIntensity: 0.35 });
  const a = mesh(new THREE.BoxGeometry(1.2, 3.2, 0.8), mat);
  a.position.set(-1.1, 1.4, 0);
  a.rotation.z = Math.PI / 4;
  const b = mesh(new THREE.BoxGeometry(1.2, 6, 0.8), mat);
  b.position.set(1.4, 2.5, 0);
  b.rotation.z = -Math.PI / 6;
  check.add(a, b);
  check.position.set(0, 7.2, 0);
  g.add(check);
  // Conveyor in front: shapes ride along and get "fixed" (twisted ones turn upright and green).
  // Conveyor along the east wall, running from the back of the building toward the plaza.
  const belt = mesh(new THREE.BoxGeometry(2.6, 0.7, 16), lambert('#3f3f46'));
  belt.position.set(l.hx + 3.4, 0.35, 0);
  g.add(belt);
  const shapes: THREE.Mesh[] = [];
  const prism = new THREE.CylinderGeometry(0.9, 0.9, 0.9, 6);
  for (let i = 0; i < 5; i++) {
    const s = mesh(prism, lambert('#f97316'));
    s.position.set(l.hx + 3.4, 1.2, -7 + i * 3.5);
    g.add(s);
    shapes.push(s);
  }
  bake(check);
  bake(g, { keep: [check, ...shapes] });
  g.update = (t) => {
    check.rotation.y = Math.sin(t * 0.8) * 0.4;
    shapes.forEach((s, i) => {
      const z = (((t * 2.2 + i * 3.5) % 17.5) + 17.5) % 17.5 - 8.75;
      s.position.z = z;
      const fixed = z > 0;
      s.rotation.z = fixed ? 0 : 0.6;
      (s.material as THREE.MeshLambertMaterial).color.set(fixed ? '#10b981' : '#f97316');
    });
  };
  return g;
}

function tileFactory(l: Landmark): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  g.add(base(l, 6, '#eef0f7'));
  frontFace(g, l, l.hz, { door: '#4f46e5', windows: [1.6] });
  // Saw-tooth roof: right triangles extruded front to back, glass on the steep side.
  const tooth = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(5, 0), new THREE.Vector2(5, 2.6)]);
  const toothGeo = new THREE.ExtrudeGeometry(tooth, { depth: l.hz * 2, bevelEnabled: false }).translate(0, 0, -l.hz);
  for (let i = 0; i < 4; i++) g.add(at(mesh(toothGeo, lambert('#c7cbe0')), -l.hx + i * 5, 6, 0));
  const chimney = mesh(new THREE.CylinderGeometry(1.1, 1.4, 9, 10), lambert('#4f46e5'));
  chimney.position.set(l.hx - 3, 10, -l.hz + 3);
  g.add(chimney);
  // Map tiles rising out of the chimney.
  bake(g);
  const shades = ['#818cf8', '#a5b4fc', '#6366f1', '#c7d2fe'];
  const N = 14;
  const tiles = new THREE.InstancedMesh(new THREE.BoxGeometry(1.5, 0.18, 1.5), lambert('#ffffff'), N);
  tiles.receiveShadow = true;
  tiles.frustumCulled = false; // they rise far above where the first frame put them
  for (let i = 0; i < N; i++) tiles.setColorAt(i, new THREE.Color(shades[i % shades.length]));
  g.add(tiles);
  const tile = new THREE.Object3D();
  g.update = (t) => {
    for (let i = 0; i < N; i++) {
      const k = ((t * 0.35 + i / N) % 1 + 1) % 1;
      tile.position.set(l.hx - 3 + Math.sin(i * 2.1 + k * 3) * k * 3, 15 + k * 16, -l.hz + 3 + Math.cos(i * 1.3) * k * 3);
      tile.rotation.set(k * 2 + i, k * 3, 0);
      tile.scale.setScalar(1 - k * 0.6);
      tile.updateMatrix();
      tiles.setMatrixAt(i, tile.matrix);
    }
    tiles.instanceMatrix.needsUpdate = true;
  };
  return g;
}

function library(l: Landmark): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  g.add(at(mesh(new THREE.BoxGeometry(l.hx * 2 + 2, 0.8, l.hz * 2 + 2), lambert('#e7e2d8')), 0, 0.4, 0));
  g.add(at(mesh(new THREE.BoxGeometry(l.hx * 2 - 3, 6.5, l.hz * 2 - 3), lambert('#faf7f0')), 0, 4, -0.8));
  // The name board hangs in front of the columns, the door sits on the wall behind them.
  frontFace(g, l, l.hz - 2.3, { door: '#7c6a58', signY: 4.6, signZ: l.hz });
  for (let i = 0; i < 6; i++) {
    if (i === 2 || i === 3) continue;
    const col = mesh(new THREE.CylinderGeometry(0.45, 0.5, 6.2, 10), lambert('#ffffff'));
    col.position.set(-l.hx + 2 + i * ((l.hx * 2 - 4) / 5), 3.9, l.hz - 0.6);
    g.add(col);
  }
  const roof = mesh(new THREE.CylinderGeometry(0.01, l.hx + 1.6, 3, 4, 1).rotateY(Math.PI / 4).scale(1, 1, (l.hz + 1.6) / (l.hx + 1.6)), lambert('#d9d5ee'));
  roof.position.set(0, 8.5, 0);
  g.add(roof);
  // An index tree (B-tree) sculpture in front of the steps.
  const tree = new THREE.Group();
  const nodeMat = new THREE.MeshLambertMaterial({ color: '#4f46e5', emissive: '#4338ca', emissiveIntensity: 0.25 });
  const leafMat = lambert('#a5b4fc');
  const linkMat = lambert('#d4d4d8');
  const nodes: [number, number, boolean][] = [[0, 6, true], [-2.6, 3.6, true], [2.6, 3.6, true], [-3.6, 1.2, false], [-1.6, 1.2, false], [1.6, 1.2, false], [3.6, 1.2, false]];
  for (const [x, y, inner] of nodes) tree.add(at(mesh(new THREE.BoxGeometry(inner ? 1.6 : 1.1, 0.7, 0.7), inner ? nodeMat : leafMat), x, y, 0));
  for (const [a, b] of [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]]) {
    const p = new THREE.Vector3(nodes[a][0], nodes[a][1], 0);
    const q = new THREE.Vector3(nodes[b][0], nodes[b][1], 0);
    const len = p.distanceTo(q);
    const link = mesh(new THREE.CylinderGeometry(0.08, 0.08, len, 5), linkMat, false);
    link.position.copy(p.clone().add(q).multiplyScalar(0.5));
    link.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize());
    tree.add(link);
  }
  bake(tree);
  tree.position.set(l.hx + 5, 0.8, l.hz - 1);
  g.add(tree);
  bake(g, { keep: [tree] });
  g.update = (t) => {
    tree.rotation.y = Math.sin(t * 0.5) * 0.6;
  };
  return g;
}

function lookout(l: Landmark): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  const mast = mesh(new THREE.CylinderGeometry(0.7, 1.3, 16, 10), lambert('#f4f2fb'));
  mast.position.y = 8;
  g.add(mast);
  const deck = mesh(new THREE.CylinderGeometry(3.2, 2.6, 1.2, 16), lambert('#4f46e5'));
  deck.position.y = 16.2;
  g.add(deck);
  const rail = mesh(new THREE.TorusGeometry(3.1, 0.12, 6, 24), lambert('#e4e4e7'));
  rail.rotation.x = Math.PI / 2;
  rail.position.y = 17.4;
  g.add(rail);
  // A slowly turning globe with a map grid, the map viewer's sign.
  const globe = mesh(new THREE.SphereGeometry(1.7, 16, 12), new THREE.MeshLambertMaterial({ color: '#a5b4fc', wireframe: false }));
  globe.position.y = 19;
  const grid = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(1.75, 10, 8)), new THREE.LineBasicMaterial({ color: '#4338ca' }));
  globe.add(grid);
  g.add(globe);
  const telescope = mesh(new THREE.CylinderGeometry(0.25, 0.35, 2.2, 8), lambert('#3f3f46'));
  telescope.rotation.z = Math.PI / 2.6;
  telescope.position.set(-5, 1.4, 4);
  const board = new THREE.Group();
  frontFace(board, l, 0, { signY: 2.6 });
  for (const x of [-2.6, 2.6]) board.add(at(mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.2, 6), lambert('#a1a1aa')), x, 1.1, -0.05));
  board.position.set(-1.5, 0, 8.5);
  board.rotation.y = -Math.PI / 4;
  g.add(board);
  g.add(telescope, at(mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.4, 5), lambert('#71717a')), -5, 0.7, 4));
  bake(g, { keep: [globe] });
  g.update = (t) => {
    globe.rotation.y = t * 0.5;
  };
  return g;
}

export function landmarkObjects(): (THREE.Group & Animated)[] {
  const makers: Record<string, (l: Landmark) => THREE.Group & Animated> = {
    twin: controlCentre,
    qa: inspectionHouse,
    api: tileFactory,
    sql: library,
    map: lookout,
  };
  return LANDMARKS.map((l) => {
    const obj = makers[l.key](l);
    obj.position.set(l.x, heightAt(l.x, l.z) - 0.15, l.z);
    // Makers put the front to the south; it turns around where the door is on the north side.
    if (l.key !== 'map' && l.door[1] < l.z) obj.rotation.y = Math.PI;
    obj.name = `landmark-${l.key}`;
    return obj;
  });
}

/** Plaza details: a fountain-like map marker and benches. */
function plaza(): THREE.Group & Animated {
  const g = new THREE.Group() as THREE.Group & Animated;
  const y = heightAt(0, 0);
  const basin = mesh(new THREE.CylinderGeometry(4.2, 4.6, 0.8, 24), lambert('#e7e2d8'));
  basin.position.set(0, y + 0.4, 0);
  const water = mesh(new THREE.CylinderGeometry(3.7, 3.7, 0.2, 24), new THREE.MeshLambertMaterial({ color: '#8fd0ea' }), false);
  water.position.set(0, y + 0.75, 0);
  const pin = new THREE.Group();
  const head = mesh(new THREE.SphereGeometry(1.1, 16, 12), lambert(ACCENT));
  head.position.y = 2.6;
  const tip = mesh(new THREE.ConeGeometry(0.8, 1.8, 16).rotateX(Math.PI), lambert(ACCENT));
  tip.position.y = 1.4;
  const dot = mesh(new THREE.SphereGeometry(0.42, 12, 8), lambert('#ffffff'), false);
  dot.position.set(0, 2.6, 0.85);
  pin.add(head, tip, dot);
  pin.position.set(0, y + 0.6, 0);
  g.add(basin, water, pin);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const bench = mesh(new THREE.BoxGeometry(2.6, 0.5, 0.9), lambert('#b08a6a'));
    bench.position.set(Math.cos(a) * 11, heightAt(Math.cos(a) * 11, Math.sin(a) * 11) + 0.45, Math.sin(a) * 11);
    bench.rotation.y = -a + Math.PI / 2;
    g.add(bench);
  }
  bake(pin);
  bake(g, { keep: [pin] });
  g.update = (t) => {
    pin.position.y = y + 0.8 + Math.sin(t * 1.6) * 0.25;
    pin.rotation.y = t * 0.6;
  };
  return g;
}

/* ---------------------------------------------------------------- walker */

export interface Walker extends THREE.Group {
  animate(t: number, speed: number, grounded: boolean): void;
}

/** A small surveying robot (original design): round body, visor, antenna, little legs. */
export function walker(): Walker {
  const g = new THREE.Group() as Walker;
  const white = lambert('#fafafa');
  const indigo = lambert(ACCENT);
  const dark = new THREE.MeshLambertMaterial({ color: '#1e1b4b' });
  const body = new THREE.Group();
  const torso = mesh(new THREE.CapsuleGeometry(0.55, 0.45, 6, 14), white);
  torso.position.y = 1.05;
  const belt = mesh(new THREE.CylinderGeometry(0.57, 0.57, 0.18, 18), indigo);
  belt.position.y = 0.95;
  const head = mesh(new THREE.SphereGeometry(0.5, 18, 14), white);
  head.position.y = 1.95;
  const visor = mesh(new THREE.SphereGeometry(0.42, 18, 12, -Math.PI / 2.2, Math.PI / 1.1, Math.PI / 3.2, Math.PI / 3), dark);
  visor.position.set(0, 1.97, 0.12);
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#a5b4fc' });
  const eyes = [-0.15, 0.15].map((x) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), eyeMat);
    e.position.set(x, 2.0, 0.52);
    return e;
  });
  const antenna = mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 5), lambert('#71717a'));
  antenna.position.y = 2.65;
  const bulb = mesh(new THREE.SphereGeometry(0.11, 10, 8), indigo);
  bulb.position.y = 2.92;
  // A tiny survey staff on the back.
  const pack = mesh(new THREE.BoxGeometry(0.6, 0.55, 0.28), indigo);
  pack.position.set(0, 1.25, -0.58);
  body.add(torso, belt, head, visor, ...eyes, antenna, bulb, pack);
  const legs = [-0.25, 0.25].map((x) => {
    const leg = new THREE.Group();
    const l = mesh(new THREE.CapsuleGeometry(0.14, 0.32, 4, 8), lambert('#d4d4d8'));
    l.position.y = -0.25;
    const foot = mesh(new THREE.BoxGeometry(0.26, 0.14, 0.36), indigo);
    foot.position.set(0, -0.48, 0.05);
    leg.add(l, foot);
    leg.position.set(x, 0.55, 0);
    return leg;
  });
  const arms = [-0.68, 0.68].map((x) => {
    const arm = new THREE.Group();
    const a = mesh(new THREE.CapsuleGeometry(0.11, 0.38, 4, 8), white);
    a.position.y = -0.28;
    arm.add(a);
    arm.position.set(x, 1.35, 0);
    return arm;
  });
  g.add(body, ...legs, ...arms);
  g.animate = (t, speed, grounded) => {
    const k = Math.min(1, speed / 9);
    const swing = grounded ? Math.sin(t * (6 + speed * 0.55)) * 0.7 * k : 0.35;
    legs[0].rotation.x = swing;
    legs[1].rotation.x = -swing;
    arms[0].rotation.x = -swing * 0.8;
    arms[1].rotation.x = swing * 0.8;
    body.position.y = grounded ? Math.abs(Math.sin(t * (6 + speed * 0.55))) * 0.08 * k : 0;
    bulb.scale.setScalar(1 + Math.sin(t * 5) * 0.15);
  };
  return g;
}

/* ----------------------------------------------------------------- world */

export interface WorldScene {
  scene: THREE.Scene;
  ground: THREE.Mesh;
  sun: THREE.DirectionalLight;
  hemi: THREE.HemisphereLight;
  sea: THREE.Mesh;
  animated: Animated[];
}

export function buildScene(island: Island, opts: { anisotropy: number; lowPower: boolean }): WorldScene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#d4eaf7');
  scene.fog = new THREE.Fog('#d4eaf7', 280, 1000);

  const hemi = new THREE.HemisphereLight('#ffffff', '#a9c99a', 1.9);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff6e8', 2.4);
  sun.position.set(60, 110, 40);
  sun.castShadow = !opts.lowPower;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -70;
  sc.right = 70;
  sc.top = 70;
  sc.bottom = -70;
  sc.near = 10;
  sc.far = 320;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);

  const ground = groundMesh(island, opts.anisotropy);
  scene.add(ground, campusDecal(island, opts.anisotropy, opts.lowPower ? 1024 : 2048));
  const sea = new THREE.Mesh(
    new THREE.PlaneGeometry(6000, 6000).rotateX(-Math.PI / 2),
    new THREE.MeshPhongMaterial({ color: '#7cc6e2', shininess: 80, specular: '#ffffff', transparent: true, opacity: 0.82 }),
  );
  sea.position.y = SEA_LEVEL;
  scene.add(sea);

  scene.add(buildingMeshes(island));
  scene.add(treeMeshes(island));
  const animated: Animated[] = [];
  const cl = clouds();
  scene.add(cl);
  animated.push(cl);
  const pl = plaza();
  scene.add(pl);
  animated.push(pl);
  for (const obj of landmarkObjects()) {
    obj.name = 'landmark';
    scene.add(obj);
    animated.push(obj);
  }
  return { scene, ground, sun, hemi, sea, animated };
}
