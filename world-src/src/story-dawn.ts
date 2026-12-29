/**
 * "고요한 새벽": the quiet scene between 삭개오 and 엠마오. A garden with a stone before a door in the
 * hill, one long night, and the morning the stone lies aside: light inside, folded cloth, and
 * flowers opening all around. Nobody is drawn here. Afterwards the garden stays in bloom.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { heightAt } from './island';
import { glow } from './story-extra';
import { ROLL, dot, gardenFlowers } from './story-after';
import { pool, soft, stand } from './story-star';
import { ease, lambert, mesh } from './story-view';
import { DAWN_DOOR, TOMB } from './story';

export type DawnStage = 'shut' | 'open' | 'bloom';
export interface DawnView extends THREE.Group {
  setStage(s: DawnStage, instant?: boolean): void;
  /** `night` 0…1: fireflies drift over the garden while it is dark and the stone is still shut. */
  update(t: number, dt: number, night: number): void;
}

const STONE_R = 1.9;
const FLIES = 18;
const PETALS = ['#ffffff', '#fff7d6', '#fbcfe8', '#fde68a', '#ddd6fe'];

export function dawnView(calm: boolean, lowPower: boolean): DawnView {
  const g = new THREE.Group() as DawnView;

  /* the hill and its door, facing west (built facing +z) */
  const hill = new THREE.Group();
  const grass = ['#8fb56a', '#7ea65c'].map((c) => lambert(c));
  for (const [x, z, w, h, d, c] of [[0, -0.9, 4.9, 4.1, 3.6, 0], [-2.6, -0.4, 2.6, 2.7, 2.9, 1], [2.7, -0.6, 2.5, 2.9, 2.8, 1]]) {
    const m = mesh(new THREE.SphereGeometry(1, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), grass[c]);
    m.scale.set(w, h, d);
    m.position.set(x, 0, z);
    hill.add(m);
  }
  const rock = ['#d6cfc0', '#c4bcab', '#e2dccf'].map((c) => lambert(c, { flatShading: true }));
  [[-2.4, 0.7, 1.1], [-2.5, 2, 1], [-1.6, 3.2, 1], [0, 3.6, 1.05], [1.6, 3.2, 1], [2.5, 2, 1], [2.4, 0.7, 1.1]].forEach(([x, y, r], i) => {
    const b = mesh(new THREE.IcosahedronGeometry(r, 1), rock[i % 3]);
    b.position.set(x, y, 2.3);
    b.rotation.set(i, i * 2, 0);
    hill.add(b);
  });
  const mouth = mesh(new THREE.CircleGeometry(1.7, 26), new THREE.MeshBasicMaterial({ color: '#1c1917' }), false);
  mouth.position.set(0, 1.6, 2.75);
  const track = mesh(new THREE.BoxGeometry(6.6, 0.14, 1), rock[1]);
  track.position.set(1.7, 0.05, 3.5);
  const slab = mesh(new THREE.BoxGeometry(2, 0.34, 0.6), rock[2]);
  slab.position.set(0, 0.62, 3);
  hill.add(mouth, track, slab);
  bake(hill);
  const inner = new THREE.Mesh(
    new THREE.CircleGeometry(1.68, 26),
    new THREE.MeshBasicMaterial({ map: soft, color: '#ffe3a1', transparent: true, opacity: 0, depthWrite: false }),
  );
  inner.scale.setScalar(1.25);
  inner.position.set(0, 1.6, 2.8);
  const cloth = new THREE.Group();
  for (const [x, w, y] of [[-0.35, 0.8, 0.84], [-0.35, 0.66, 0.94], [0.55, 0.42, 0.85]]) {
    const c = mesh(new THREE.BoxGeometry(w, 0.1, 0.4), lambert('#fffdf7', { emissive: '#8a7a50', emissiveIntensity: 0.35 }), false);
    c.position.set(x, y, 3.05);
    cloth.add(c);
  }
  bake(cloth);
  const stone = mesh(new THREE.CylinderGeometry(STONE_R, STONE_R, 0.55, 26).rotateX(Math.PI / 2), lambert('#cbc3b2'));
  const shine = glow('#ffdf9a', 10, 0);
  shine.position.set(0, 1.7, 3.6);
  hill.add(inner, cloth, stone, shine);
  hill.rotation.y = -Math.PI / 2;
  stand(hill, TOMB);
  const floor = pool(DAWN_DOOR[0] + 0.6, DAWN_DOOR[1], 6.5, '#ffd98a');
  g.add(hill, floor);

  /* flowers: a green stem, five petals and a yellow heart each, opening outward from the door */
  const at = gardenFlowers(lowPower ? 170 : 340);
  const stems = new THREE.InstancedMesh(new THREE.ConeGeometry(0.07, 0.5, 5).translate(0, 0.25, 0), lambert('#7fb35a', { emissive: '#33502a', emissiveIntensity: 0.5 }), at.length);
  const leaf = new THREE.Shape();
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    const r = 0.13 + 0.17 * Math.abs(Math.cos(a * 2.5));
    leaf[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  const cup = new THREE.ShapeGeometry(leaf).rotateX(-Math.PI / 2);
  // The tips stand up a little.
  const tip = cup.attributes.position;
  for (let i = 0; i < tip.count; i++) tip.setY(i, Math.hypot(tip.getX(i), tip.getZ(i)) * 0.45);
  cup.computeVertexNormals();
  const cups = new THREE.InstancedMesh(cup, lambert('#ffffff', { side: THREE.DoubleSide, emissive: '#77705f', emissiveIntensity: 0.45 }), at.length);
  const hearts = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.075, 0), lambert('#facc15', { emissive: '#a16207', emissiveIntensity: 0.4 }), at.length);
  at.forEach((_, i) => cups.setColorAt(i, new THREE.Color(PETALS[Math.floor(dot(i, 3) * PETALS.length)])));
  g.add(stems, cups, hearts);

  /* fireflies */
  const flyAt = new Float32Array(FLIES * 3);
  const flyGeo = new THREE.BufferGeometry();
  flyGeo.setAttribute('position', new THREE.BufferAttribute(flyAt, 3));
  const flyMat = new THREE.PointsMaterial({ size: 0.5, map: soft, color: '#e7f59b', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const flies = new THREE.Points(flyGeo, flyMat);
  flies.frustumCulled = false;
  g.add(flies);

  let want = 0; // stone and light
  let rolled = 0;
  let wantBloom = 0;
  let bloom = 0;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const pos = new THREE.Vector3();
  const size = new THREE.Vector3();
  function drawStone(): void {
    const k = ease(rolled) * ROLL;
    stone.position.set(k, STONE_R + 0.1, 3.5);
    stone.rotation.z = -k / STONE_R;
    // The light comes out as the door opens.
    const l = ease(Math.max(0, rolled * 1.6 - 0.6));
    inner.material.opacity = l;
    shine.material.opacity = l * 0.7;
    floor.material.opacity = l * 0.75;
    shine.visible = floor.visible = inner.visible = l > 0.01;
    cloth.visible = rolled > 0.3;
  }
  function drawFlowers(): void {
    at.forEach(([x, z], i) => {
      const far = Math.min(1, Math.hypot(x - DAWN_DOOR[0], z - DAWN_DOOR[1]) / 16);
      const k = ease(Math.min(1, Math.max(0, bloom * 1.7 - far * 0.7)));
      const tall = (0.7 + dot(i, 4) * 0.7) * (0.35 + 0.65 * k);
      pos.set(x, heightAt(x, z), z);
      q.setFromAxisAngle(up, dot(i, 5) * 6);
      stems.setMatrixAt(i, m.compose(pos, q, size.set(1, tall, 1)));
      pos.y += tall * 0.48;
      cups.setMatrixAt(i, m.compose(pos, q, size.setScalar(0.12 + 1.15 * k)));
      pos.y += 0.06 * k;
      hearts.setMatrixAt(i, m.compose(pos, q, size.setScalar(0.3 + 0.8 * k)));
    });
    for (const o of [stems, cups, hearts]) o.instanceMatrix.needsUpdate = true;
  }
  g.setStage = (s, instant = false) => {
    want = s === 'shut' ? 0 : 1;
    wantBloom = s === 'bloom' ? 1 : 0;
    if (!instant && !calm) return;
    rolled = want;
    bloom = wantBloom;
    drawStone();
    drawFlowers();
  };
  g.setStage('shut', true);
  for (const o of [stems, cups, hearts]) o.computeBoundingSphere();

  g.update = (t, dt, night) => {
    if (rolled !== want) {
      rolled = want > rolled ? Math.min(1, rolled + dt / 3.2) : 0;
      drawStone();
    }
    if (bloom !== wantBloom) {
      bloom = wantBloom > bloom ? Math.min(1, bloom + dt / 3.6) : 0;
      drawFlowers();
    }
    const lit = night * (1 - rolled);
    flyMat.opacity = lit * 0.8;
    flies.visible = lit > 0.02;
    if (!flies.visible) return;
    const drift = calm ? 0 : t;
    for (let i = 0; i < FLIES; i++) {
      const x = TOMB[0] - 9 + (dot(i, 6) - 0.5) * 16 + Math.sin(drift * 0.4 + i) * 1.2;
      const z = TOMB[1] + (dot(i, 7) - 0.5) * 20 + Math.cos(drift * 0.33 + i * 2) * 1.2;
      flyAt.set([x, heightAt(x, z) + 0.7 + dot(i, 8) * 1.8 + Math.sin(drift * 0.7 + i * 3) * 0.3, z], i * 3);
    }
    flyGeo.attributes.position.needsUpdate = true;
  };
  return g;
}
