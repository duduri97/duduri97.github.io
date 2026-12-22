/** Warm windows of the city at night, one group for each project building, so a neighbourhood can go dark by itself. */
import * as THREE from 'three';
import { glowTexture } from './hanok';
import { LANDMARKS, heightAt, type Building, type LandmarkKey } from './island';
import { windowsNear } from './outage';

export interface CityLights extends THREE.Group {
  /** How dark it is, and which neighbourhoods have power. Fades, never flickers. */
  update(night: number, powered: (key: LandmarkKey) => boolean, dt: number): void;
  /** 0 dark … 1 all on. */
  power(key: LandmarkKey): number;
}
export function cityLights(buildings: Building[], share: number): CityLights {
  const g = new THREE.Group() as CityLights;
  const spots = windowsNear(buildings, share);
  const pane = new THREE.PlaneGeometry(1.4, 1.6);
  const m = new THREE.Matrix4();
  const turned = new THREE.Matrix4().makeRotationY(Math.PI / 2);
  const halo = glowTexture();
  const parts = LANDMARKS.map(({ key, door }) => {
    const mat = new THREE.MeshBasicMaterial({ color: '#ffd98a', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false });
    const im = new THREE.InstancedMesh(pane, mat, spots[key].length);
    spots[key].forEach((w, i) => {
      if (w.sideways) m.copy(turned);
      else m.identity();
      im.setMatrixAt(i, m.setPosition(w.x, w.y, w.z));
    });
    im.computeBoundingSphere();
    im.visible = false;
    // A lamp over the door of the project itself.
    const lamp = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo, color: '#ffd27a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
    lamp.scale.setScalar(11);
    lamp.position.set(door[0], heightAt(...door) + 4.5, door[1]);
    lamp.visible = false;
    g.add(im, lamp);
    return { key, im, mat, lamp, on: 1 };
  });
  g.update = (night, powered, dt) => {
    for (const p of parts) {
      p.on += ((powered(p.key) ? 1 : 0) - p.on) * Math.min(1, dt * 2.2);
      p.mat.opacity = night * p.on * 0.95;
      p.lamp.material.opacity = night * p.on * 0.5;
      p.im.visible = p.lamp.visible = night * p.on > 0.01;
    }
  };
  g.power = (key) => parts.find((p) => p.key === key)!.on;
  return g;
}
