/**
 * What the finished stories leave on the island when their own scene leaves nothing: the staff and
 * the footprints by the parted sea, the lone tree in flower and the green field below the cave.
 * (The great fish and the lamp on the boat stay in their own scenes, see story-extra.ts.)
 */
import * as THREE from 'three';
import { bake } from './batch';
import { heightAt } from './island';
import { dot, footprints } from './story-after';
import { stand } from './story-star';
import { lambert, mesh } from './story-view';
import { BROOM_TREE, ELISHA, SEA_END, type ChapterKey } from './story';

export interface TracesView extends THREE.Group {
  show(done: ReadonlySet<ChapterKey>): void;
}

export function tracesView(): TracesView {
  const g = new THREE.Group() as TracesView;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();

  /* the sea */
  const sea = new THREE.Group();
  const at = footprints();
  const feet = new THREE.InstancedMesh(
    new THREE.CircleGeometry(0.15, 10).scale(1, 1.9, 1).rotateX(-Math.PI / 2),
    lambert('#8d7650', { transparent: true, opacity: 0.6, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }),
    at.length,
  );
  at.forEach(([x, z], i) => {
    const s = 0.75 + dot(i % 6, 2) * 0.5;
    feet.setMatrixAt(i, m.compose(new THREE.Vector3(x, heightAt(x, z) + 0.07, z), q, new THREE.Vector3(s, 1, s)));
  });
  feet.computeBoundingSphere();
  const staff = new THREE.Group();
  const wood = lambert('#8a5a35');
  const pole = mesh(new THREE.CylinderGeometry(0.09, 0.12, 3.4, 8), wood);
  pole.position.y = 1.5;
  const crook = mesh(new THREE.TorusGeometry(0.34, 0.08, 8, 16, Math.PI * 1.25), wood);
  crook.position.set(-0.34, 3.2, 0);
  const ribbon = mesh(new THREE.BoxGeometry(0.75, 0.3, 0.05), lambert('#38bdf8', { emissive: '#0c4a6e', emissiveIntensity: 0.4 }));
  ribbon.position.set(0.42, 2.5, 0);
  staff.add(pole, crook, ribbon);
  staff.rotation.z = -0.07;
  bake(staff);
  stand(staff, [SEA_END[0] + 3.4, SEA_END[1] + 1.5]);
  sea.add(feet, staff);

  /* the lone tree in flower, and the field that was only ploughed */
  const elijah = new THREE.Group();
  const y = heightAt(...BROOM_TREE);
  const blossom = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.2, 0), lambert('#ffffff', { emissive: '#8a7f8f', emissiveIntensity: 0.35 }), 130);
  const crowns = [[0.2, 3.5, 0, 1.7], [1.7, 3, 0.4, 1.25], [-1.3, 3.1, -0.3, 1.2], [0.5, 3.1, 1.3, 1.1], [0.7, 3.2, -1.3, 1.1]];
  for (let i = 0; i < blossom.count; i++) {
    const [cx, cy, cz, r] = crowns[i % crowns.length];
    const a = dot(i, 1) * Math.PI * 2;
    const h = dot(i, 2) * 1.3 - 0.3;
    const w = Math.sqrt(Math.max(0, 1 - h * h));
    blossom.setMatrixAt(i, m.makeTranslation(BROOM_TREE[0] + cx + Math.cos(a) * w * r, y + cy + h * r * 0.68, BROOM_TREE[1] + cz + Math.sin(a) * w * r));
    blossom.setColorAt(i, new THREE.Color(i % 4 ? '#ffffff' : '#fbcfe8'));
  }
  blossom.computeBoundingSphere();
  const sprouts = new THREE.InstancedMesh(new THREE.ConeGeometry(0.16, 0.6, 5).translate(0, 0.3, 0), lambert('#5fa84a'), 5 * 11);
  for (let i = 0; i < sprouts.count; i++) {
    const x = ELISHA[0] + 3 + Math.floor(i / 11) * 1.5;
    const z = ELISHA[1] + 1 - 4 + (i % 11) * 0.8;
    sprouts.setMatrixAt(i, m.compose(new THREE.Vector3(x, heightAt(x, z) + 0.06, z), q, new THREE.Vector3(1, 0.8 + dot(i, 3) * 0.7, 1)));
  }
  sprouts.computeBoundingSphere();
  elijah.add(blossom, sprouts);

  g.add(sea, elijah);
  g.show = (done) => {
    sea.visible = done.has('sea');
    elijah.visible = done.has('elijah');
  };
  g.show(new Set());
  return g;
}
