/**
 * A little electric scooter: throttle, brake, steering and bumping into things.
 * Plain math like player.ts so it is unit-tested without WebGL.
 *
 * Heading uses the walker's convention: forward is (sin h, cos h) on the ground (x, z).
 */
import { heightAt } from './island';
import { blocked, type BoxIndex } from './player';

export const SCOOTER = {
  /** Top speed forward / backward (units per second). Walking is 9, running 19. */
  max: 30,
  reverse: 7,
  accel: 20,
  brake: 42,
  /** Rolling resistance when no throttle. */
  drag: 1.4,
  /** Turn rate at speed (radians per second). */
  turn: 2.3,
  radius: 1.05,
  /** Steepest climb, rise per unit of travel. */
  maxSlope: 0.9,
  /** How close the rider must stand to hop on. */
  reach: 3.2,
} as const;

export interface Scooter {
  id: number;
  x: number;
  z: number;
  y: number;
  heading: number;
  speed: number;
  /** Set for one step when the scooter hits something. */
  bumped: boolean;
}

export interface DriveInput {
  /** -1..1: W forward, S brake then reverse. */
  throttle: number;
  /** -1..1: D right, A left (screen sense, with the camera behind the scooter). */
  steer: number;
  /** Hand brake. */
  brake: boolean;
}

export function createScooter(id: number, x: number, z: number, heading = 0): Scooter {
  return { id, x, z, y: heightAt(x, z), heading, speed: 0, bumped: false };
}

export function driveStep(s: Scooter, input: DriveInput, dt: number, index: BoxIndex): Scooter {
  const next = { ...s, bumped: false };
  const t = Math.max(-1, Math.min(1, input.throttle));
  // Speed: throttle forward, S brakes first and reverses once stopped.
  if (input.brake) {
    next.speed = approach(next.speed, 0, SCOOTER.brake * dt);
  } else if (t > 0) {
    next.speed = next.speed < 0 ? approach(next.speed, 0, SCOOTER.brake * dt) : Math.min(SCOOTER.max, next.speed + SCOOTER.accel * t * dt);
  } else if (t < 0) {
    next.speed = next.speed > 0 ? approach(next.speed, 0, SCOOTER.brake * dt) : Math.max(-SCOOTER.reverse, next.speed + SCOOTER.accel * 0.6 * t * dt);
  } else {
    next.speed = approach(next.speed, 0, (SCOOTER.drag + Math.abs(next.speed) * 0.05) * dt * 4);
  }
  // Steering only bites when rolling, and flips when reversing like a real handlebar.
  const grip = Math.min(1, Math.abs(next.speed) / 6) * Math.sign(next.speed);
  next.heading -= Math.max(-1, Math.min(1, input.steer)) * SCOOTER.turn * grip * dt;

  const dx = Math.sin(next.heading) * next.speed * dt;
  const dz = Math.cos(next.heading) * next.speed * dt;
  const ok = (nx: number, nz: number) => {
    if (blocked(nx, nz, index, SCOOTER.radius)) return false;
    const travel = Math.hypot(nx - next.x, nz - next.z);
    const rise = heightAt(nx, nz) - heightAt(next.x, next.z);
    return !(travel > 0 && rise / travel > SCOOTER.maxSlope);
  };
  if (dx !== 0 || dz !== 0) {
    if (ok(next.x + dx, next.z + dz)) {
      next.x += dx;
      next.z += dz;
    } else if (Math.abs(dx) > Math.abs(dz) * 0.35 && ok(next.x + dx, next.z)) {
      // Glancing blow: slide along the wall, losing some speed.
      next.x += dx;
      next.speed *= 0.9;
    } else if (Math.abs(dz) > Math.abs(dx) * 0.35 && ok(next.x, next.z + dz)) {
      next.z += dz;
      next.speed *= 0.9;
    } else {
      next.speed *= -0.25;
      next.bumped = true;
    }
  }
  next.y = heightAt(next.x, next.z);
  return next;
}

function approach(v: number, target: number, by: number): number {
  return v > target ? Math.max(target, v - by) : Math.min(target, v + by);
}

/** The closest scooter within reach of (x, z), if any. */
export function nearestScooter(list: Scooter[], x: number, z: number, reach: number = SCOOTER.reach): Scooter | null {
  let best: Scooter | null = null;
  let bestD = reach;
  for (const s of list) {
    const d = Math.hypot(s.x - x, s.z - z);
    if (d < bestD) {
      best = s;
      bestD = d;
    }
  }
  return best;
}

/** Where the rider steps off: beside the scooter on the left, else the right, else behind. */
export function dismountSpot(s: Scooter, index: BoxIndex): [number, number] {
  const lx = Math.cos(s.heading);
  const lz = -Math.sin(s.heading);
  const options: [number, number][] = [
    [s.x + lx * 1.8, s.z + lz * 1.8],
    [s.x - lx * 1.8, s.z - lz * 1.8],
    [s.x - Math.sin(s.heading) * 2.2, s.z - Math.cos(s.heading) * 2.2],
  ];
  return options.find(([x, z]) => !blocked(x, z, index)) ?? [s.x, s.z];
}

/** Where scooters wait at the start: by the plaza, the tile factory, the QA house and the village gate. */
export const SCOOTER_SPOTS: [number, number, number][] = [
  [-7, 30, 0],
  [-64, 44, Math.PI / 2],
  [44, -26, -Math.PI / 2],
  [-10, 560, Math.PI],
];
