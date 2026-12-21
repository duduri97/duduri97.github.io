/**
 * Fewer draw calls: merges the meshes of a rigid group into one mesh per look. Plain coloured
 * parts share one material and carry their colour in the vertices, so a whole house front or a
 * whole head is a single draw. Parts that move or change on their own are passed in `keep`.
 */
import * as THREE from 'three';

type Look = THREE.Material & { color?: THREE.Color; emissive?: THREE.Color; emissiveIntensity?: number; map?: THREE.Texture | null; flatShading?: boolean };

const painted = new Map<string, THREE.MeshLambertMaterial>();
/** One shared material per side for everything whose colour sits in the vertices. */
function paintedMaterial(side: THREE.Side): THREE.MeshLambertMaterial {
  const key = String(side);
  let m = painted.get(key);
  if (!m) painted.set(key, (m = new THREE.MeshLambertMaterial({ vertexColors: true, side })));
  return m;
}

/** Already merged once by `bake`: its colours are in the vertices. */
const isPainted = (m: THREE.Material) => painted.get(String(m.side)) === m;

/** Plain: an unnamed, opaque, unlit-by-itself Lambert colour. Only these give up their own material. */
function isPlain(m: Look): boolean {
  if (isPainted(m)) return true;
  return (
    m.type === 'MeshLambertMaterial' && !m.name && !m.map && !m.transparent && !m.flatShading && !m.vertexColors && m.alphaTest === 0 &&
    !(m as THREE.MeshLambertMaterial).emissiveMap && (m.emissive!.getHex() === 0 || m.emissiveIntensity === 0)
  );
}

/** Two materials with the same signature look the same, so their parts can be one mesh. */
function signature(m: Look): string {
  if (isPlain(m)) return `plain|${m.side}`;
  if (m.type !== 'MeshLambertMaterial' || m.name || m.map || (m as THREE.MeshLambertMaterial).emissiveMap || m.vertexColors) return m.uuid;
  return [m.color!.getHex(), m.emissive!.getHex(), m.emissiveIntensity, m.side, m.transparent, m.opacity, m.depthWrite, m.flatShading].join('|');
}

interface Bucket {
  material: THREE.Material;
  plain: boolean;
  parts: { mesh: THREE.Mesh; matrix: THREE.Matrix4 }[];
}

function merge(b: Bucket): THREE.BufferGeometry {
  let nv = 0;
  let ni = 0;
  for (const { mesh } of b.parts) {
    const { position } = mesh.geometry.attributes;
    nv += position.count;
    ni += mesh.geometry.index?.count ?? position.count;
  }
  const textured = !b.plain && !!(b.material as Look).map;
  const pos = new Float32Array(nv * 3);
  const nor = new Float32Array(nv * 3);
  const col = b.plain ? new Float32Array(nv * 3) : null;
  const uv = textured ? new Float32Array(nv * 2) : null;
  const index = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  const v = new THREE.Vector3();
  const nm = new THREE.Matrix3();
  let at = 0;
  let ia = 0;
  for (const { mesh, matrix } of b.parts) {
    const g = mesh.geometry;
    const p = g.attributes.position;
    const n = g.attributes.normal;
    nm.getNormalMatrix(matrix);
    const color = (mesh.material as Look).color;
    const own = isPainted(mesh.material as THREE.Material) ? g.attributes.color : null;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(matrix).toArray(pos, (at + i) * 3);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(nor, (at + i) * 3);
      if (col && own) col.set([own.getX(i), own.getY(i), own.getZ(i)], (at + i) * 3);
      else if (col) color!.toArray(col, (at + i) * 3);
      if (uv) uv.set([g.attributes.uv.getX(i), g.attributes.uv.getY(i)], (at + i) * 2);
    }
    // A mirrored part would turn its triangles inside out.
    const flip = matrix.determinant() < 0;
    const count = g.index?.count ?? p.count;
    for (let i = 0; i < count; i++) {
      const j = flip ? i - (i % 3) + (2 - (i % 3)) : i;
      index[ia + i] = at + (g.index ? g.index.getX(j) : j);
    }
    at += p.count;
    ia += count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  if (uv) out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(index, 1));
  return out;
}

const cache = new Map<string, THREE.BufferGeometry[]>();

export interface BakeOptions {
  /** Parts (with everything below them) that move or change on their own. */
  keep?: THREE.Object3D[];
  /** Same key = same shapes: the merged geometry is shared instead of built again. */
  key?: string;
}

/** Merges everything below `root` that is not kept. The merged meshes are added to `root` itself. */
export function bake<T extends THREE.Object3D>(root: T, { keep = [], key }: BakeOptions = {}): T {
  const kept = new Set(keep);
  const buckets = new Map<string, Bucket>();
  const remove: THREE.Object3D[] = [];
  const walk = (o: THREE.Object3D, matrix: THREE.Matrix4) => {
    for (const c of o.children) {
      if (kept.has(c)) continue;
      if (!c.visible) throw new Error('bake: a hidden part would be shown for good, keep it instead');
      c.updateMatrix();
      const m = matrix.clone().multiply(c.matrix);
      walk(c, m);
      const mesh = c as THREE.Mesh;
      if (!mesh.isMesh || (c as THREE.InstancedMesh).isInstancedMesh) continue;
      const mat = mesh.material as THREE.Material;
      const sig = `${signature(mat as Look)}|${mesh.castShadow}|${mesh.receiveShadow}|${mesh.renderOrder}`;
      let b = buckets.get(sig);
      if (!b) buckets.set(sig, (b = { plain: isPlain(mat as Look), material: isPlain(mat as Look) ? paintedMaterial(mat.side) : mat, parts: [] }));
      b.parts.push({ mesh, matrix: m });
      remove.push(c);
    }
  };
  walk(root, new THREE.Matrix4());
  let geos = key ? cache.get(key) : undefined;
  if (!geos) {
    geos = [...buckets.values()].map(merge);
    if (key) cache.set(key, geos);
  }
  for (const o of remove) {
    if (hasKept(o, kept)) throw new Error('bake: a kept part hangs below a merged one');
    o.removeFromParent();
  }
  [...buckets.values()].forEach((b, i) => {
    const first = b.parts[0].mesh;
    const m = new THREE.Mesh(geos![i], b.material);
    m.castShadow = first.castShadow;
    m.receiveShadow = first.receiveShadow;
    m.renderOrder = first.renderOrder;
    root.add(m);
  });
  prune(root, kept);
  return root;
}

function hasKept(o: THREE.Object3D, kept: Set<THREE.Object3D>): boolean {
  let found = false;
  o.traverse((c) => (found ||= kept.has(c)));
  return found;
}

/** Empty groups left behind still cost a matrix update every frame. */
function prune(o: THREE.Object3D, kept: Set<THREE.Object3D>): void {
  for (const c of [...o.children]) {
    if (kept.has(c)) continue;
    prune(c, kept);
    if (c.type === 'Group' && !c.children.length) c.removeFromParent();
  }
}

/** How many draws a group takes when all of it is on screen. */
export function meshCount(o: THREE.Object3D): number {
  let n = 0;
  o.traverse((c) => {
    if ((c as THREE.Mesh).isMesh || (c as THREE.Sprite).isSprite) n += 1;
  });
  return n;
}
