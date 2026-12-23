/**
 * "지도 배달 본부": a DB connection is a delivery scooter, the pool is the garage. Two troubles a
 * back end really gets, as rules without any drawing: scooters that never come back, and a few big
 * loads that keep every scooter busy. The numbers at the end of each were measured, see `real`.
 */
import { DEPOT, LANDMARKS } from './island';

export type DeliveryKey = 'leak' | 'block';
export const DELIVERIES: DeliveryKey[] = ['leak', 'block'];

export const POST = 'https://dudurian.tistory.com/205';
export const EXAMPLE = 'https://github.com/duduri97/blog-examples/tree/main/205-gateway-304-leak';
export const POOL_REPORT = 'https://github.com/duduri97/spatial-openapi-sdk/blob/main/docs/CONNECTION_POOL_BENCHMARK.md';

/** What the browser kept: how many of the two are solved. */
export function readDelivery(v: unknown): number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= DELIVERIES.length ? v : 0;
}

/* ------------------------------------------------ 1. scooters that never come back */
/** From the example of post 205: 32 connections, 40 requests one after another. */
export const FLEET = 32;
export const CALLS = 40;
export const ROUND = 8;

export interface Garage {
  free: number;
  served: number;
  failed: number;
}
/** Sends `n` orders one after another. A scooter that is not handed back is gone for good. */
export function sendOrders(g: Garage, n: number, handBack: boolean): Garage {
  const served = handBack ? (g.free > 0 ? n : 0) : Math.min(n, g.free);
  return { free: handBack ? g.free : g.free - served, served: g.served + served, failed: g.failed + n - served };
}

/* ------------------------------------------------ 2. big loads in front of everybody */
export const SCOOTERS = 10;
export const MORE_SCOOTERS = 30;
export const DAY_TICKS = 45;
/** People who ask for a big map; nobody asks again before the last one has come. */
export const BIG_PEOPLE = 12;
export const BIG_SLOW = 60;
export const BIG_LIGHT = 1;

export interface Frame {
  big: number;
  small: number;
  waiting: number;
  bigDone: number;
}
/** One morning at the garage: a small map every tick, a big one every second tick. First come, first served. */
export function morning(scooters: number, bigTicks: number): Frame[] {
  let riding: { big: boolean; until: number }[] = [];
  const line: boolean[] = [];
  let bigDone = 0;
  return Array.from({ length: DAY_TICKS }, (_, t) => {
    bigDone += riding.filter((r) => r.big && r.until <= t).length;
    riding = riding.filter((r) => r.until > t);
    if (t % 2 === 0 && riding.filter((r) => r.big).length + line.filter(Boolean).length < BIG_PEOPLE) line.push(true);
    line.push(false);
    while (line.length && riding.length < scooters) {
      const big = line.shift()!;
      riding.push({ big, until: t + (big ? bigTicks : 1) });
    }
    const big = riding.filter((r) => r.big).length;
    return { big, small: riding.length - big, waiting: line.length, bigDone };
  });
}

/* ------------------------------------------------ the garage on the island */
export const DEPOT_BAYS: [number, number][] = Array.from({ length: SCOOTERS }, (_, i) => [DEPOT.x + (i - (SCOOTERS - 1) / 2) * 1.5, DEPOT.z + 0.8]);
/** How many scooters stand in the bays: nearly none have come back until the first trouble is solved. */
export const bikesHome = (solved: number, out: boolean) => (solved === 0 ? 1 : SCOOTERS - (out ? RIDERS.length : 0));

/** Each rider's way from the garage to a building, round the fountain. */
export const RIDERS: [number, number][][] = LANDMARKS.filter((l) => l.key !== 'map').map((l) => {
  const side = Math.sign(l.door[0]);
  return [[side * 2.5, DEPOT.door[1] - 2], [side * 9, -9], ...(l.door[1] > 0 ? [[side * 9, 9] as [number, number]] : []), [l.door[0] * 0.93, l.door[1] * 0.93]];
});
const RIDE_SPEED = 8;
/** Seconds at the door, handing over the map. */
const HANDOVER = 2;

function along(way: [number, number][], s: number): [number, number] {
  let left = Math.max(0, s);
  for (let i = 1; i < way.length; i++) {
    const [a, b] = [way[i - 1], way[i]];
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (left <= d || i === way.length - 1) {
      const k = Math.min(1, left / d);
      return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
    }
    left -= d;
  }
  return way[0];
}
const lengthOf = (way: [number, number][]) => way.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - way[i][0], p[1] - way[i][1]), 0);

/** Where rider `i` is at `t` seconds: there and back, keeping to the right, with rounded corners. */
export function riderAt(i: number, t: number): { x: number; z: number; heading: number } {
  const way = RIDERS[i];
  const len = lengthOf(way);
  const trip = len / RIDE_SPEED + HANDOVER;
  const now = (((t + i * 3.7) % (trip * 2)) + trip * 2) % (trip * 2);
  const back = now >= trip;
  const s = Math.min(len, (now % trip) * RIDE_SPEED);
  const at = (d: number) => along(way, back ? len - Math.min(len, Math.max(0, d)) : Math.min(len, d));
  const [a, b] = [at(s - 1.2), at(s + 1.2)];
  const heading = Math.atan2(b[0] - a[0], b[1] - a[1]);
  return { x: (a[0] + b[0]) / 2 - Math.cos(heading) * 0.9, z: (a[1] + b[1]) / 2 + Math.sin(heading) * 0.9, heading };
}
