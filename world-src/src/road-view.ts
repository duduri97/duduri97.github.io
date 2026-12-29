/**
 * The story road drawn on the ground: small golden stars set into the paths, from the plaza past
 * every stop and over the bridge into the village. One draw call. Around every finished story the stars
 * light up, so the way already walked shines, most of all at night.
 */
import * as THREE from 'three';
import { BRIDGE, PLAZA_RADIUS, WALKS, heightAt } from './island';
import { glowTexture } from './hanok';
import { lambert } from './story-view';
import { ALL_CHAPTERS, chapterDef, type ChapterKey } from './story';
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

/** The story each star belongs to: the one that starts nearest to it. */
export function starStory([x, z]: Point): ChapterKey {
  let best = ALL_CHAPTERS[0];
  const away = (p: Point) => Math.hypot(p[0] - x, p[1] - z);
  for (const c of ALL_CHAPTERS) if (away(c.start) < away(best.start)) best = c;
  return best.key;
}

export interface RoadView extends THREE.Group {
  /** The stories finished so far. Newly lit stars come on one after another, unless `instant`. */
  light(done: readonly ChapterKey[], instant?: boolean): void;
  lit(): number;
  update(dt: number, night: number): void;
}

export function roadView(lanes: readonly Lane[]): RoadView {
  const g = new THREE.Group() as RoadView;
  const star = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 ? 0.2 : 0.6;
    const a = (i * Math.PI) / 4;
    star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const at = roadStars(lanes);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const slope = new THREE.Vector3();
  const one = new THREE.Vector3();
  // Lying flat on the slope.
  const lay = (o: THREE.InstancedMesh, i: number, [x, z]: Point, high: number, size: number) => {
    slope.set(heightAt(x - 0.5, z) - heightAt(x + 0.5, z), 1, heightAt(x, z - 0.5) - heightAt(x, z + 0.5)).normalize();
    o.setMatrixAt(i, m.compose(new THREE.Vector3(x, heightAt(x, z) + high, z), q.setFromUnitVectors(up, slope), one.setScalar(size)));
  };
  const flat = new THREE.ShapeGeometry(star).rotateX(-Math.PI / 2);
  const over = (k: number) => ({ polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k });
  const stars = new THREE.InstancedMesh(flat, lambert('#d2b56c', { emissive: '#6b4a14', emissiveIntensity: 0.25, ...over(4) }), at.length);
  at.forEach((p, i) => lay(stars, i, p, 0.12, 1));
  stars.receiveShadow = true;
  stars.computeBoundingSphere();
  stars.name = 'story-road';

  const bright = new THREE.InstancedMesh(flat, new THREE.MeshBasicMaterial({ color: '#ffd23f', ...over(6) }), at.length);
  const haloMat = new THREE.MeshBasicMaterial({ map: glowTexture(), color: '#ffc94d', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, ...over(5) });
  const halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2), haloMat, at.length);
  // The same stars as below in another order, so the whole road is their reach.
  for (const o of [bright, halo]) {
    o.boundingSphere = stars.boundingSphere;
    o.count = 0;
  }
  g.add(stars, halo, bright);

  const owner = at.map(starStory);
  let want = 0;
  let shown = 0;
  let order: number[] = [];
  g.light = (done, instant = false) => {
    const kept = order.filter((i) => done.includes(owner[i]));
    const have = new Set(kept);
    const fresh = at.map((_, i) => i).filter((i) => !have.has(i) && done.includes(owner[i]));
    if (!fresh.length && kept.length === order.length) return;
    // From the story outwards.
    const away = (i: number) => Math.hypot(at[i][0] - chapterDef(owner[i]).start[0], at[i][1] - chapterDef(owner[i]).start[1]);
    fresh.sort((a, b) => away(a) - away(b));
    order = [...kept, ...fresh];
    order.forEach((i, k) => {
      lay(bright, k, at[i], 0.15, 1.15);
      lay(halo, k, at[i], 0.14, 1);
    });
    bright.instanceMatrix.needsUpdate = halo.instanceMatrix.needsUpdate = true;
    want = order.length;
    shown = instant ? want : Math.min(shown, kept.length);
  };
  g.lit = () => want;
  g.update = (dt, night) => {
    shown = Math.min(want, shown + dt * 14);
    bright.count = halo.count = Math.floor(shown);
    haloMat.opacity = 0.18 + 0.62 * night;
  };
  return g;
}
