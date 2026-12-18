/**
 * Walking, running and jumping on the island: plain math so it is unit-tested without WebGL.
 */
import { heightAt, landMargin, pondInside, type Box } from './island';

export const WALK_SPEED = 9;
export const RUN_SPEED = 19;
export const JUMP_SPEED = 9.5;
export const GRAVITY = 26;
export const RADIUS = 0.65;
/** How close to the water line the visitor may walk (world units inside the coast). */
export const SHORE_MARGIN = 2.5;
/** Steepest step the walker climbs in one frame, as rise per unit of horizontal travel. */
export const MAX_SLOPE = 1.6;

export interface PlayerState {
  x: number;
  z: number;
  y: number;
  vy: number;
  heading: number;
  grounded: boolean;
  moving: boolean;
  running: boolean;
}

export interface MoveInput {
  /** -1..1 forward / right in camera space. */
  forward: number;
  right: number;
  run: boolean;
  jump: boolean;
  /** Camera yaw (radians); forward = the direction the camera looks along the ground. */
  yaw: number;
}

/** Uniform grid over the obstacle boxes so a step only checks a handful of them. */
export class BoxIndex {
  private cells = new Map<string, Box[]>();
  constructor(private boxes: Box[], private cell = 20) {
    for (const b of boxes) {
      for (const key of this.keysFor(b.x - b.hx, b.z - b.hz, b.x + b.hx, b.z + b.hz)) {
        const list = this.cells.get(key);
        if (list) list.push(b);
        else this.cells.set(key, [b]);
      }
    }
  }
  private keysFor(x0: number, z0: number, x1: number, z1: number): string[] {
    const keys: string[] = [];
    for (let i = Math.floor(x0 / this.cell); i <= Math.floor(x1 / this.cell); i++) {
      for (let j = Math.floor(z0 / this.cell); j <= Math.floor(z1 / this.cell); j++) keys.push(`${i},${j}`);
    }
    return keys;
  }
  near(x: number, z: number, r: number): Box[] {
    const out = new Set<Box>();
    for (const key of this.keysFor(x - r, z - r, x + r, z + r)) for (const b of this.cells.get(key) ?? []) out.add(b);
    return [...out];
  }
  get size(): number {
    return this.boxes.length;
  }
}

/** True when a circle of radius r at (x, z) overlaps the box. */
export function hitsBox(x: number, z: number, r: number, b: Box): boolean {
  const dx = Math.max(0, Math.abs(x - b.x) - b.hx);
  const dz = Math.max(0, Math.abs(z - b.z) - b.hz);
  return dx * dx + dz * dz < r * r;
}

/** Water (sea or the village pond) keeps the walker out. */
export function wet(x: number, z: number): boolean {
  return landMargin(x, z) < SHORE_MARGIN || pondInside(x, z) > -0.8;
}

export function blocked(x: number, z: number, index: BoxIndex, r = RADIUS): boolean {
  if (wet(x, z)) return true;
  return index.near(x, z, r + 1).some((b) => hitsBox(x, z, r, b));
}

export function createPlayer(x: number, z: number): PlayerState {
  return { x, z, y: heightAt(x, z), vy: 0, heading: Math.PI, grounded: true, moving: false, running: false };
}

/** Desired ground velocity from the keys, relative to the camera. */
export function inputVelocity(input: MoveInput): [number, number] {
  let f = input.forward;
  let r = input.right;
  const len = Math.hypot(f, r);
  if (len < 0.05) return [0, 0];
  if (len > 1) {
    f /= len;
    r /= len;
  }
  const speed = input.run ? RUN_SPEED : WALK_SPEED;
  // Camera looks along (sin(yaw), cos(yaw)) negated: forward on screen = away from the camera.
  const fx = -Math.sin(input.yaw);
  const fz = -Math.cos(input.yaw);
  const rx = Math.cos(input.yaw);
  const rz = -Math.sin(input.yaw);
  return [(fx * f + rx * r) * speed, (fz * f + rz * r) * speed];
}

/**
 * Advances the player by dt seconds. Moves each axis separately so the walker slides along walls,
 * refuses steps that are too steep and keeps out of the sea.
 */
export function step(p: PlayerState, vx: number, vz: number, jump: boolean, dt: number, index: BoxIndex): PlayerState {
  const next = { ...p };
  const tryMove = (nx: number, nz: number) => {
    if (blocked(nx, nz, index)) return false;
    const travel = Math.hypot(nx - next.x, nz - next.z);
    const rise = heightAt(nx, nz) - heightAt(next.x, next.z);
    if (next.grounded && travel > 0 && rise / travel > MAX_SLOPE) return false;
    next.x = nx;
    next.z = nz;
    return true;
  };
  const movedX = vx !== 0 && tryMove(next.x + vx * dt, next.z);
  const movedZ = vz !== 0 && tryMove(next.x, next.z + vz * dt);
  next.moving = movedX || movedZ;
  if (Math.hypot(vx, vz) > 0.1) next.heading = Math.atan2(vx, vz);

  const ground = heightAt(next.x, next.z);
  if (jump && next.grounded) {
    next.vy = JUMP_SPEED;
    next.grounded = false;
  }
  if (!next.grounded) {
    next.vy -= GRAVITY * dt;
    next.y += next.vy * dt;
    if (next.y <= ground) {
      next.y = ground;
      next.vy = 0;
      next.grounded = true;
    }
  } else {
    // Follow the ground; small drops become a short fall so stairs feel natural.
    if (next.y - ground > 0.6) next.grounded = false;
    else next.y = ground;
  }
  return next;
}

/** Steering toward a clicked point; returns null once arrived. */
export function steerTo(p: PlayerState, target: [number, number], run: boolean): [number, number] | null {
  const dx = target[0] - p.x;
  const dz = target[1] - p.z;
  const d = Math.hypot(dx, dz);
  if (d < 0.8) return null;
  const speed = Math.min(run ? RUN_SPEED : WALK_SPEED, d * 4);
  return [(dx / d) * speed, (dz / d) * speed];
}
