/**
 * The story road drawn on the ground: small golden stars set into the paths, from the plaza past
 * every stop and over the bridge into the village. One draw call.
 */
import * as THREE from 'three';
import { BRIDGE, PLAZA_RADIUS, WALKS, heightAt } from './island';
import { lambert } from './story-view';
import type { Lane } from './village';

type Point = [number, number];
const GAP = 5;

/** Every stretch of the road: the footpaths of the city island, the bridge, the lanes of the village. */
export function roadLines(lanes: readonly Lane[]): Point[][] {
  const start = Math.min(...lanes.map((l) => l.a[1]));
  return [...WALKS.filter((w) => !w.aside).map((w) => w.pts), [[BRIDGE.x, BRIDGE.z0], [BRIDGE.x, start]], ...lanes.map((l): Point[] => [l.a, l.b])];
}
/** Where the stars lie, evenly along each stretch; none on the plaza and never two on one spot. */
export function roadStars(lanes: readonly Lane[]): Point[] {
  const out: Point[] = [];
  for (const pts of roadLines(lanes)) {
    let left = GAP / 2;
    for (let i = 1; i < pts.length; i++) {
      const [a, b] = [pts[i - 1], pts[i]];
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      for (; left < len; left += GAP) {
        const p: Point = [a[0] + ((b[0] - a[0]) * left) / len, a[1] + ((b[1] - a[1]) * left) / len];
        if (Math.hypot(...p) > PLAZA_RADIUS + 1 && !out.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < GAP * 0.6)) out.push(p);
      }
      left -= len;
    }
  }
  return out;
}

export function roadView(lanes: readonly Lane[]): THREE.InstancedMesh {
  const star = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 0.2 : 0.6;
    const a = (i * Math.PI) / 4;
    star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const at = roadStars(lanes);
  const gold = lambert('#eab308', { emissive: '#b45309', emissiveIntensity: 0.35, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  const stars = new THREE.InstancedMesh(new THREE.ShapeGeometry(star).rotateX(-Math.PI / 2), gold, at.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const slope = new THREE.Vector3();
  const one = new THREE.Vector3(1, 1, 1);
  at.forEach(([x, z], i) => {
    // Lying flat on the slope.
    slope.set(heightAt(x - 0.5, z) - heightAt(x + 0.5, z), 1, heightAt(x, z - 0.5) - heightAt(x, z + 0.5)).normalize();
    stars.setMatrixAt(i, m.compose(new THREE.Vector3(x, heightAt(x, z) + 0.12, z), q.setFromUnitVectors(up, slope), one));
  });
  stars.receiveShadow = true;
  stars.computeBoundingSphere();
  stars.name = 'story-road';
  return stars;
}
