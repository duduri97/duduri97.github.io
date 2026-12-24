/** The notice board at the lookout: a trophy on two posts. No words, so it reads in both languages. */
import * as THREE from 'three';
import { heightAt } from './island';
import { RACE_GOAL } from './race';

/** Beside the lookout's door, out of the way of whoever arrives. */
export const BOARD_SPOT: [number, number] = [RACE_GOAL[0] + 9, RACE_GOAL[1] + 9];
export const BOARD_REACH = 4;

export function raceBoard(): THREE.Group {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 160;
  const g = c.getContext('2d')!;
  g.fillStyle = '#fef9c3';
  g.fillRect(0, 0, 256, 160);
  g.strokeStyle = '#b45309';
  g.lineWidth = 12;
  g.strokeRect(6, 6, 244, 148);
  g.font = '78px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('🏆', 88, 86);
  // Three lines, like a list of names.
  for (const [i, col] of ['#f59e0b', '#a1a1aa', '#c2703d'].entries()) {
    g.fillStyle = col;
    g.fillRect(150, 42 + i * 30, 72 - i * 14, 14);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const wood = new THREE.MeshLambertMaterial({ color: '#92400e' });
  const group = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    group.add(m);
  };
  for (const x of [-1.6, 1.6]) add(new THREE.BoxGeometry(0.22, 3.6, 0.22), wood, x, 1.8, 0);
  add(new THREE.BoxGeometry(3.9, 2.5, 0.16), wood, 0, 2.9, 0);
  add(new THREE.PlaneGeometry(3.6, 2.2), new THREE.MeshLambertMaterial({ map }), 0, 2.9, 0.1);
  add(new THREE.BoxGeometry(4.4, 0.16, 0.9), wood, 0, 4.25, 0);
  group.position.set(BOARD_SPOT[0], heightAt(...BOARD_SPOT), BOARD_SPOT[1]);
  // Faces those who come up from the plaza.
  group.rotation.y = Math.atan2(-RACE_GOAL[0], -RACE_GOAL[1]);
  return group;
}
