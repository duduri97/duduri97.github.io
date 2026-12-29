/**
 * Where things lie that the finished stories leave on the island: the flowers of the garden and the
 * feet on the shores. Pure places, no three.js.
 */
import { SEA_LEVEL, SEA_PATH, heightAt } from './island';
import { SEA_END, SEA_STAFF, TOMB } from './story';

type Point = [number, number];
/** The same scattered value 0…1 for the same thing every time. */
export const dot = (i: number, k: number) => ((Math.sin(i * 127.1 + k * 311.7) * 43758.5453) % 1 + 1) % 1;
/** How far the stone of the garden rolls to the side. */
export const ROLL = 3.8;

/** Where the flowers grow: all round the garden, off the path, the hill and the place the stone rolls to. */
export function gardenFlowers(n: number): Point[] {
  const out: Point[] = [];
  for (let i = 0; out.length < n && i < n * 8; i++) {
    const a = dot(i, 1) * Math.PI * 2;
    const r = 12 * Math.sqrt(dot(i, 2));
    const x = TOMB[0] - 6 + Math.cos(a) * r;
    const z = TOMB[1] + Math.sin(a) * r;
    if (Math.abs(z - TOMB[1]) < 1.7 && x < TOMB[0]) continue;
    if (Math.abs(x - TOMB[0]) < 4.6 && Math.abs(z - TOMB[1]) < 5.4) continue;
    if (Math.hypot(x - (TOMB[0] - 3.5), z - (TOMB[1] + ROLL)) < 2.3) continue;
    out.push([x, z]);
  }
  return out;
}

/** Many feet, big and small, on both shores, all going the same way: south. */
export function footprints(): Point[] {
  const out: Point[] = [];
  for (const [from, to] of [[396, SEA_STAFF[1]], [SEA_PATH.z1, SEA_END[1] + 10]])
    for (let row = 0; row < 6; row++)
      for (let z = from + dot(row, 1) * 1.2, i = 0; z < to; z += 1.15, i++) out.push([SEA_PATH.x - 3.2 + row * 1.25 + (i % 2 ? 0.17 : -0.17), z]);
  return out.filter(([x, z]) => heightAt(x, z) > SEA_LEVEL + 0.15);
}
