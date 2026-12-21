import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { bake, meshCount } from './batch';
import { PALETTES, VILLAGER_PALETTES, makeCharacter, viewer } from './characters';
import { animal } from './animals';

const lam = (color: string, extra: THREE.MeshLambertMaterialParameters = {}) => new THREE.MeshLambertMaterial({ color, ...extra });
function box(color: string, x = 0, extra?: THREE.MeshLambertMaterialParameters): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), lam(color, extra));
  m.position.x = x;
  return m;
}
const meshes = (o: THREE.Object3D) => {
  const out: THREE.Mesh[] = [];
  o.traverse((c) => (c as THREE.Mesh).isMesh && out.push(c as THREE.Mesh));
  return out;
};
const bounds = (o: THREE.Object3D) => new THREE.Box3().setFromObject(o, true);

describe('bake: many small meshes become a few', () => {
  it('merges plain colours into one mesh that keeps each colour, place and triangle', () => {
    const g = new THREE.Group();
    const inner = new THREE.Group();
    inner.position.y = 5;
    inner.rotation.y = 0.7;
    inner.add(box('#ff0000', 2));
    g.add(box('#00ff00'), inner);
    const before = bounds(g);
    bake(g);
    const [m, ...rest] = meshes(g);
    expect(rest).toHaveLength(0);
    expect(m.geometry.index!.count).toBe(72);
    const after = bounds(g);
    for (const k of ['x', 'y', 'z'] as const) {
      expect(after.min[k]).toBeCloseTo(before.min[k], 5);
      expect(after.max[k]).toBeCloseTo(before.max[k], 5);
    }
    const c = m.geometry.attributes.color;
    const seen = new Set(Array.from({ length: c.count }, (_, i) => `${Math.round(c.getX(i))},${Math.round(c.getY(i))}`));
    expect(seen).toEqual(new Set(['1,0', '0,1']));
  });

  it('bakes indexed and unindexed shapes together, and keeps normals at length 1 under uneven scale', () => {
    const g = new THREE.Group();
    const a = box('#fff');
    a.scale.set(3, 1, 0.2);
    a.rotation.z = 0.5;
    const b = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), lam('#000'));
    g.add(a, b);
    bake(g);
    const [m] = meshes(g);
    const n = m.geometry.attributes.normal;
    for (let i = 0; i < n.count; i++) expect(Math.hypot(n.getX(i), n.getY(i), n.getZ(i))).toBeCloseTo(1, 4);
    expect(m.geometry.index!.count).toBe(36 + 60);
  });

  it('leaves the kept parts alone and does not mix different looks', () => {
    const g = new THREE.Group();
    const moving = box('#123456', 9);
    const glowing = box('#ffffff', 1, { emissive: '#ff0000', emissiveIntensity: 1 });
    const glowing2 = box('#ffffff', 2, { emissive: '#ff0000', emissiveIntensity: 1 });
    const quiet = box('#ffffff', 3);
    quiet.castShadow = true;
    g.add(moving, glowing, glowing2, quiet, box('#aaaaaa', 4));
    bake(g, { keep: [moving] });
    expect(moving.parent).toBe(g);
    // the kept one, both glowing ones together, the one with a shadow, the one without
    expect(meshes(g)).toHaveLength(4);
    expect(meshes(g).filter((m) => m.castShadow)).toHaveLength(1);
  });

  it('keeps textures usable: the picture coordinates survive', () => {
    const map = new THREE.Texture();
    const g = new THREE.Group();
    const a = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshLambertMaterial({ map }));
    g.add(a, box('#ffffff'));
    bake(g);
    const pic = meshes(g).find((m) => (m.material as THREE.MeshLambertMaterial).map === map)!;
    expect(pic.geometry.attributes.uv.count).toBe(4);
  });

  it('keeps the colours when an already merged group is merged again', () => {
    const basket = bake(new THREE.Group().add(box('#ff0000'), box('#0000ff', 2)));
    const pile = bake(new THREE.Group().add(basket, box('#00ff00', 4)));
    const [m, ...rest] = meshes(pile);
    expect(rest).toHaveLength(0);
    const c = m.geometry.attributes.color;
    const seen = new Set(Array.from({ length: c.count }, (_, i) => `${c.getX(i)},${c.getY(i)},${c.getZ(i)}`));
    expect(seen).toEqual(new Set(['1,0,0', '0,0,1', '0,1,0']));
  });

  it('refuses to flatten something hidden, which would show it for good', () => {
    const g = new THREE.Group();
    const hidden = box('#ffffff');
    hidden.visible = false;
    g.add(hidden, box('#000000'));
    expect(() => bake(g)).toThrow(/hidden/);
  });
});

describe('people and animals are cheap to draw', () => {
  it('draws every look in at most eight pieces', () => {
    for (const kind of Object.keys(PALETTES) as (keyof typeof PALETTES)[]) expect(meshCount(makeCharacter(kind))).toBeLessThanOrEqual(8);
    for (const l of VILLAGER_PALETTES) expect(meshCount(makeCharacter(l.kind, l.palette))).toBeLessThanOrEqual(8);
    expect(meshCount(animal('cow'))).toBeLessThanOrEqual(6);
    expect(meshCount(animal('hen'))).toBeLessThanOrEqual(4);
  });

  it('shares the shapes between two people in the same clothes', () => {
    const [a, b] = [makeCharacter('hanbok'), makeCharacter('hanbok')].map((c) => meshes(c).map((m) => m.geometry.uuid));
    expect(a).toEqual(b);
  });

  it('hides people beyond the viewing distance and shows them again up close', () => {
    const c = makeCharacter('hanbok');
    c.position.set(200, 0, 0);
    c.updateMatrixWorld(true);
    const still = { speed: 0, grounded: true, emote: 0, riding: false, landed: 9 };
    const shown = () => meshes(c).some((m) => {
      let o: THREE.Object3D | null = m;
      while (o) {
        if (!o.visible) return false;
        o = o.parent;
      }
      return true;
    });
    Object.assign(viewer, { x: 0, z: 0, far: 150 });
    c.animate(1, still);
    expect(shown()).toBe(false);
    expect(c.visible).toBe(true); // the story decides that one
    viewer.x = 100;
    c.animate(1, still);
    expect(shown()).toBe(true);
    viewer.far = Infinity;
  });
});
