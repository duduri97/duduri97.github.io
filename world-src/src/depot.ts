/**
 * The delivery depot north of the plaza: a small garage, its scooters, and (once its two troubles
 * are solved) scooters that carry map parcels to the buildings and back. All scooters are one mesh
 * drawn many times, so the whole place costs a handful of draws.
 */
import * as THREE from 'three';
import { bake } from './batch';
import { DEPOT_BAYS, RIDERS, riderAt } from './delivery';
import { DEPOT, heightAt } from './island';

const lambert = (color: string) => new THREE.MeshLambertMaterial({ color });
function part(geo: THREE.BufferGeometry, color: string, x: number, y: number, z: number, shadow = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, lambert(color));
  m.position.set(x, y, z);
  m.castShadow = shadow;
  m.receiveShadow = true;
  return m;
}
const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

/** A delivery scooter with a parcel box, in few triangles. Its nose points to +z. */
function courier(): THREE.Mesh {
  const g = new THREE.Group();
  const wheel = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 10).rotateZ(Math.PI / 2);
  const stem = part(new THREE.CylinderGeometry(0.07, 0.08, 1.2, 6), '#ea580c', 0, 0.95, 0.78);
  stem.rotation.x = -0.18;
  g.add(
    part(box(0.6, 0.18, 1.9), '#ea580c', 0, 0.42, 0),
    part(wheel, '#27272a', 0, 0.3, 0.85),
    part(wheel, '#27272a', 0, 0.3, -0.85),
    stem,
    part(box(1, 0.1, 0.1), '#27272a', 0, 1.55, 0.7),
    part(box(0.85, 0.75, 0.8), '#fef3c7', 0, 0.95, -0.55),
    part(box(0.87, 0.14, 0.82), '#5eead4', 0, 1, -0.55),
  );
  return bake(g).children[0] as THREE.Mesh;
}

/** A sign with the depot's picture: a scooter and a map, no words, so it reads in both languages. */
function sign(): THREE.Mesh {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fff7ed';
  g.fillRect(0, 0, 256, 96);
  g.font = '62px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('🛵🗺️', 128, 52);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2.4), new THREE.MeshLambertMaterial({ map }));
  m.position.set(0, 5.1, DEPOT.hz + 0.12);
  return m;
}

export interface DepotView extends THREE.Group {
  /** `home` scooters stand in the bays; `out` says whether the others are delivering. */
  update(t: number, home: number, out: boolean): void;
}

export function depot(): DepotView {
  const g = new THREE.Group() as DepotView;
  const { hx, hz } = DEPOT;
  const house = new THREE.Group();
  house.add(
    part(box(hx * 2, 0.3, hz * 2), '#d6d3d1', 0, 0.15, 0),
    part(box(hx * 2, 4, 0.5), '#ffedd5', 0, 2, -hz + 0.25),
    part(box(0.5, 4, hz * 2), '#ffedd5', -hx + 0.25, 2, 0),
    part(box(0.5, 4, hz * 2), '#ffedd5', hx - 0.25, 2, 0),
    part(box(hx * 2 + 1, 0.5, hz * 2 + 1), '#ea580c', 0, 4.2, 0),
    part(box(6.8, 2.8, 0.2), '#7c2d12', 0, 5.1, hz),
  );
  // Lines between the bays.
  for (let i = 0; i <= DEPOT_BAYS.length; i++) house.add(part(box(0.1, 0.04, 3.4), '#ffffff', (i - DEPOT_BAYS.length / 2) * 1.5, 0.32, 0.6, false));
  g.add(bake(house), sign());
  g.position.set(DEPOT.x, heightAt(DEPOT.x, DEPOT.z) - 0.1, DEPOT.z);
  g.name = 'landmark';

  const one = courier();
  const fleet = new THREE.InstancedMesh(one.geometry, one.material, DEPOT_BAYS.length + RIDERS.length);
  fleet.castShadow = true;
  // Its riders go all over the campus; the box of the first pose would hide them too early.
  fleet.frustumCulled = false;
  const pose = new THREE.Object3D();
  const all = new THREE.Group() as DepotView;
  all.add(g, fleet);
  all.update = (t, home, out) => {
    DEPOT_BAYS.forEach(([x, z], i) => {
      pose.position.set(x, g.position.y + 0.3, z);
      pose.rotation.set(0, 0, 0);
      pose.scale.setScalar(i < home ? 1 : 0);
      pose.updateMatrix();
      fleet.setMatrixAt(i, pose.matrix);
    });
    RIDERS.forEach((_, i) => {
      const r = riderAt(i, t);
      pose.position.set(r.x, heightAt(r.x, r.z) + 0.05, r.z);
      pose.rotation.set(0, r.heading, 0);
      pose.scale.setScalar(out ? 1 : 0);
      pose.updateMatrix();
      fleet.setMatrixAt(DEPOT_BAYS.length + i, pose.matrix);
    });
    fleet.instanceMatrix.needsUpdate = true;
  };
  return all;
}
