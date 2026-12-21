/**
 * Chibi characters (big head, small body), built from plain shapes: an original design, no model
 * files. Three looks for the player (hanbok kid, surveying robot, cat courier) plus palette swaps
 * for the villagers.
 */
import * as THREE from 'three';
import { bake } from './batch';

export type CharKind = 'hanbok' | 'robot' | 'cat';

export interface Palette {
  top: string;
  bottom: string;
  accent: string;
  skin: string;
  hair: string;
}

export const PALETTES: Record<CharKind, Palette> = {
  hanbok: { top: '#fde68a', bottom: '#f472b6', accent: '#ef4444', skin: '#ffe4cf', hair: '#2b2118' },
  robot: { top: '#fafafa', bottom: '#d4d4d8', accent: '#4f46e5', skin: '#fafafa', hair: '#1e1b4b' },
  cat: { top: '#60a5fa', bottom: '#1e3a8a', accent: '#f59e0b', skin: '#fdba74', hair: '#fdba74' },
};

/** Villager outfits: hanbok colour sets and a few cat coats. */
export const VILLAGER_PALETTES: { kind: CharKind; palette: Palette }[] = [
  { kind: 'hanbok', palette: { top: '#bbf7d0', bottom: '#1d4ed8', accent: '#7c3aed', skin: '#ffe4cf', hair: '#2b2118' } },
  { kind: 'hanbok', palette: { top: '#fbcfe8', bottom: '#7c3aed', accent: '#f59e0b', skin: '#f9d7bf', hair: '#3f2d20' } },
  { kind: 'hanbok', palette: { top: '#ffffff', bottom: '#94a3b8', accent: '#0ea5e9', skin: '#f6d2b8', hair: '#d4d4d8' } },
  { kind: 'cat', palette: { top: '#fca5a5', bottom: '#7f1d1d', accent: '#fef3c7', skin: '#e5e7eb', hair: '#e5e7eb' } },
  { kind: 'cat', palette: { top: '#a7f3d0', bottom: '#065f46', accent: '#fde68a', skin: '#57534e', hair: '#57534e' } },
  { kind: 'hanbok', palette: { top: '#fed7aa', bottom: '#15803d', accent: '#dc2626', skin: '#ffe4cf', hair: '#2b2118' } },
  { kind: 'robot', palette: { top: '#e0f2fe', bottom: '#bae6fd', accent: '#0d9488', skin: '#e0f2fe', hair: '#134e4a' } },
];

export interface AnimState {
  speed: number;
  grounded: boolean;
  /** 0 none, 1 wave, 2 dance. */
  emote: number;
  riding: boolean;
  /** Seconds since the last landing (for squash), large when not recent. */
  landed: number;
}

export interface Character extends THREE.Group {
  kind: CharKind;
  /** The head group, so story props (a gat, a lamp) can sit on it. */
  head: THREE.Group;
  animate(t: number, s: AnimState): void;
}

/** Where the walker is, and how far away people are still drawn. main.ts keeps it current. */
export const viewer = { x: 0, z: 0, far: Infinity };

/** Too far to make out: skip drawing and animating. Uses the place from the last frame. */
export function tooFar(o: THREE.Object3D): boolean {
  const e = o.matrixWorld.elements;
  return Math.hypot(e[12] - viewer.x, e[14] - viewer.z) > viewer.far;
}

const mats = new Map<string, THREE.Material>();
function mat(color: string, extra: THREE.MeshLambertMaterialParameters = {}): THREE.Material {
  const key = color + JSON.stringify(extra);
  let m = mats.get(key);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color, ...extra });
    mats.set(key, m);
  }
  return m;
}
function part(geo: THREE.BufferGeometry, color: string, x = 0, y = 0, z = 0, extra?: THREE.MeshLambertMaterialParameters): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat(color, extra));
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

const HEAD_Y = 1.72;
const HEAD_R = 0.62;

function face(head: THREE.Group, eyeColor = '#1f1a17', blush = '#fda4af'): void {
  for (const sx of [-1, 1]) {
    const eye = part(new THREE.SphereGeometry(0.09, 10, 8), eyeColor, sx * 0.21, 0.04, HEAD_R - 0.06);
    eye.scale.set(1, 1.25, 0.6);
    const shine = part(new THREE.SphereGeometry(0.03, 6, 5), '#ffffff', sx * 0.21 + 0.03, 0.08, HEAD_R - 0.01);
    const cheek = part(new THREE.SphereGeometry(0.09, 10, 6), blush, sx * 0.36, -0.12, HEAD_R - 0.14);
    cheek.scale.set(1.3, 0.7, 0.4);
    head.add(eye, shine, cheek);
  }
  const mouth = part(new THREE.TorusGeometry(0.06, 0.018, 5, 10, Math.PI), '#7c2d12', 0, -0.14, HEAD_R - 0.03);
  mouth.rotation.z = Math.PI;
  head.add(mouth);
}

export function makeCharacter(kind: CharKind, palette: Palette = PALETTES[kind]): Character {
  const g = new THREE.Group() as Character;
  g.kind = kind;
  const body = new THREE.Group();
  const head = new THREE.Group();
  head.position.y = HEAD_Y;

  // Torso and limbs shared by every look.
  const torso = part(new THREE.CapsuleGeometry(0.36, 0.28, 6, 14), palette.top, 0, 0.98, 0);
  body.add(torso);
  const legs = [-0.17, 0.17].map((x) => {
    const leg = new THREE.Group();
    leg.add(part(new THREE.CapsuleGeometry(0.12, 0.2, 4, 8), palette.bottom, 0, -0.2, 0));
    const shoe = part(new THREE.SphereGeometry(0.15, 10, 8), kind === 'robot' ? palette.accent : '#3f3f46', 0, -0.4, 0.05);
    shoe.scale.set(1, 0.6, 1.35);
    leg.add(shoe);
    leg.position.set(x, 0.62, 0);
    return leg;
  });
  const arms = [-1, 1].map((side) => {
    const arm = new THREE.Group();
    arm.add(part(new THREE.CapsuleGeometry(0.1, 0.26, 4, 8), palette.top, 0, -0.2, 0));
    arm.add(part(new THREE.SphereGeometry(0.11, 8, 6), palette.skin, 0, -0.42, 0));
    arm.position.set(side * 0.44, 1.18, 0);
    return arm;
  });

  if (kind === 'hanbok') {
    // Jeogori with a coloured ribbon (goreum), saekdong stripes on the sleeves, a flared skirt.
    const skirt = part(new THREE.CylinderGeometry(0.3, 0.55, 0.62, 16), palette.bottom, 0, 0.62, 0);
    body.add(skirt);
    const ribbon = part(new THREE.BoxGeometry(0.08, 0.34, 0.05), palette.accent, 0.1, 0.98, 0.37);
    ribbon.rotation.z = 0.25;
    body.add(ribbon);
    const stripes = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'];
    arms.forEach((arm) => {
      stripes.forEach((c, i) => arm.add(part(new THREE.CylinderGeometry(0.112, 0.112, 0.055, 10), c, 0, -0.08 - i * 0.055, 0)));
    });
    const skin = part(new THREE.SphereGeometry(HEAD_R, 22, 18), palette.skin);
    const hair = part(new THREE.SphereGeometry(HEAD_R + 0.03, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), palette.hair);
    hair.rotation.x = -0.25;
    const bangs = part(new THREE.SphereGeometry(HEAD_R + 0.035, 18, 8, -Math.PI * 0.42, Math.PI * 0.84, Math.PI * 0.18, Math.PI * 0.18), palette.hair);
    const braid = part(new THREE.CapsuleGeometry(0.1, 0.4, 4, 8), palette.hair, 0, -0.35, -0.55);
    braid.rotation.x = 0.4;
    const daenggi = part(new THREE.BoxGeometry(0.22, 0.1, 0.04), palette.accent, 0, -0.62, -0.66);
    head.add(skin, hair, bangs, braid, daenggi);
    face(head);
  } else if (kind === 'robot') {
    const belt = part(new THREE.CylinderGeometry(0.38, 0.38, 0.12, 16), palette.accent, 0, 0.88, 0);
    const pack = part(new THREE.BoxGeometry(0.5, 0.45, 0.24), palette.accent, 0, 1.05, -0.42);
    body.add(belt, pack);
    const shell = part(new THREE.SphereGeometry(HEAD_R, 22, 18), palette.skin);
    const visor = part(new THREE.SphereGeometry(HEAD_R - 0.04, 22, 12, -Math.PI / 2.4, Math.PI / 1.2, Math.PI / 3.4, Math.PI / 3), palette.hair);
    visor.position.z = 0.08;
    const glow = mat('#a5b4fc', { emissive: '#818cf8', emissiveIntensity: 0.9 });
    for (const sx of [-1, 1]) {
      const e = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), glow);
      e.position.set(sx * 0.2, 0.04, HEAD_R - 0.02);
      e.scale.set(1, 1.3, 0.5);
      head.add(e);
    }
    const antenna = part(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 6), '#71717a', 0, HEAD_R + 0.15, 0);
    const bulb = part(new THREE.SphereGeometry(0.1, 10, 8), palette.accent, 0, HEAD_R + 0.38, 0, { emissive: palette.accent, emissiveIntensity: 0.6 });
    bulb.name = 'bulb';
    for (const sx of [-1, 1]) head.add(part(new THREE.CylinderGeometry(0.12, 0.12, 0.1, 12).rotateZ(Math.PI / 2), palette.accent, sx * (HEAD_R + 0.02), 0, 0));
    head.add(shell, visor, antenna, bulb);
  } else {
    // Cat courier: cap, ears, muzzle, a parcel bag and a tail.
    const vest = part(new THREE.CylinderGeometry(0.38, 0.4, 0.42, 14), palette.bottom, 0, 1.0, 0);
    const bag = part(new THREE.BoxGeometry(0.46, 0.36, 0.3), '#b45309', 0, 1.02, -0.44);
    const strap = part(new THREE.BoxGeometry(0.06, 0.8, 0.06), '#78350f', 0.1, 1.05, 0.36);
    strap.rotation.z = 0.6;
    const tail = part(new THREE.TorusGeometry(0.28, 0.07, 6, 12, Math.PI * 1.2), palette.skin, 0, 0.75, -0.42);
    tail.rotation.y = Math.PI / 2;
    tail.name = 'tail';
    body.add(vest, bag, strap, tail);
    const skull = part(new THREE.SphereGeometry(HEAD_R, 22, 18), palette.skin);
    skull.scale.set(1.06, 0.95, 1);
    const muzzle = part(new THREE.SphereGeometry(0.2, 12, 10), '#ffffff', 0, -0.16, HEAD_R - 0.12);
    muzzle.scale.set(1.3, 0.8, 0.8);
    const nose = part(new THREE.SphereGeometry(0.05, 8, 6), '#f472b6', 0, -0.09, HEAD_R + 0.02);
    for (const sx of [-1, 1]) {
      const ear = part(new THREE.ConeGeometry(0.18, 0.32, 4), palette.skin, sx * 0.36, HEAD_R - 0.02, 0);
      ear.rotation.z = -sx * 0.35;
      const inner = part(new THREE.ConeGeometry(0.1, 0.2, 4), '#fda4af', sx * 0.36, HEAD_R - 0.04, 0.07);
      inner.rotation.z = -sx * 0.35;
      head.add(ear, inner);
    }
    const cap = part(new THREE.SphereGeometry(HEAD_R + 0.03, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.32), palette.top);
    const brim = part(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 16, 1, false, -Math.PI / 2, Math.PI), palette.top, 0, 0.44, 0.32);
    head.add(skull, muzzle, nose, cap, brim);
    face(head, '#1f1a17', '#fecdd3');
  }
  const bulb = head.getObjectByName('bulb');
  const tail = body.getObjectByName('tail');
  // Each part that moves as one piece becomes one mesh; people in the same clothes share them.
  const key = `${kind}|${Object.values(palette).join()}`;
  bake(body, { keep: tail ? [tail] : [], key: `${key}|body` });
  bake(head, { keep: bulb ? [bulb] : [], key: `${key}|head` });
  legs.forEach((l) => bake(l, { key: `${key}|leg` }));
  arms.forEach((a) => bake(a, { key: `${key}|arm` }));
  body.add(head);
  g.head = head;
  const rig = new THREE.Group();
  rig.add(body, ...legs, ...arms);
  g.add(rig);

  g.animate = (t, s) => {
    rig.visible = !tooFar(g);
    if (!rig.visible) return;
    const k = Math.min(1, s.speed / 9);
    const cadence = 7 + s.speed * 0.5;
    let swing = s.grounded ? Math.sin(t * cadence) * 0.75 * k : 0.4;
    let armL = -swing * 0.8;
    let armR = swing * 0.8;
    let armSideL = 0;
    let armSideR = 0;
    let bob = s.grounded ? Math.abs(Math.sin(t * cadence)) * 0.1 * k : 0;
    let spin = 0;
    if (s.riding) {
      swing = 0;
      legs[0].rotation.x = legs[1].rotation.x = -0.25;
      armL = armR = -1.1;
      bob = Math.sin(t * 18) * 0.015 * Math.min(1, s.speed / 10);
    } else {
      legs[0].rotation.x = swing;
      legs[1].rotation.x = -swing;
    }
    if (s.emote === 1 && s.speed < 0.5) {
      armR = Math.PI * 0.95;
      // Out to the side: straight up, the hand hides behind the big head.
      armSideR = 0.75 + Math.sin(t * 10) * 0.3;
    } else if (s.emote === 2 && s.speed < 0.5) {
      spin = t * 5;
      armL = Math.PI * 0.85 + Math.sin(t * 8) * 0.3;
      armR = Math.PI * 0.85 - Math.sin(t * 8) * 0.3;
      bob = Math.abs(Math.sin(t * 8)) * 0.25;
    } else if (s.speed < 0.3 && s.grounded && !s.riding) {
      // Idle: breathe and glance around.
      head.rotation.y = Math.sin(t * 0.7) * 0.35;
      bob = Math.sin(t * 2.2) * 0.025;
    }
    if (s.speed >= 0.3 || s.emote) head.rotation.y *= 0.85;
    arms[0].rotation.x = armL;
    arms[1].rotation.x = armR;
    arms[0].rotation.z = armSideL;
    arms[1].rotation.z = armSideR;
    body.position.y = bob;
    rig.rotation.y = spin;
    head.rotation.z = s.grounded ? Math.sin(t * cadence * 0.5) * 0.05 * k : 0;
    // Squash on landing, stretch while rising.
    const squash = s.landed < 0.18 ? Math.sin((s.landed / 0.18) * Math.PI) * 0.22 : 0;
    const stretch = !s.grounded ? 0.08 : 0;
    g.scale.set(1 + squash * 0.6, 1 - squash + stretch, 1 + squash * 0.6);
    if (bulb) bulb.scale.setScalar(1 + Math.sin(t * 5) * 0.15);
    if (tail) tail.rotation.z = Math.sin(t * 3) * 0.3;
  };
  return g;
}
