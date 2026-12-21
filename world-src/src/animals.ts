/**
 * Small round animals for the story journey (the ark's pairs, the creation's sixth day, the
 * Samaritan's donkey, the camels from far away). Same chunky 2-3 heads-tall style as the characters; procedural only.
 */
import { tr } from './lang';
import * as THREE from 'three';
import { bake } from './batch';
import { tooFar } from './characters';

export type AnimalKind = 'sheep' | 'cow' | 'hen' | 'rabbit' | 'deer' | 'duck' | 'dog' | 'donkey' | 'camel';
/** The seven pairs that board the ark, in the order of NOAH_ANIMALS. */
export const ARK_KINDS: AnimalKind[] = ['cow', 'sheep', 'deer', 'rabbit', 'dog', 'hen', 'duck'];
export const ANIMAL_NAMES: Record<AnimalKind, string> = {
  sheep: tr('양'), cow: tr('소'), hen: tr('닭'), rabbit: tr('토끼'), deer: tr('사슴'), duck: tr('오리'), dog: tr('강아지'), donkey: tr('나귀'), camel: tr('낙타'),
};

const mats = new Map<string, THREE.MeshLambertMaterial>();
function mat(color: string): THREE.MeshLambertMaterial {
  let m = mats.get(color);
  if (!m) {
    m = new THREE.MeshLambertMaterial({ color });
    mats.set(color, m);
  }
  return m;
}
function ball(r: number, color: string, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 9), mat(color));
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  return m;
}
function stick(r: number, h: number, color: string, x: number, y: number, z: number): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 6), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

export interface Animal extends THREE.Group {
  kind: AnimalKind;
  /** Bob and swing the legs; `moving` 0..1. */
  animate(t: number, moving: number): void;
}

interface Look {
  body: string;
  head: string;
  leg: string;
  size: number;
  /** Two legs (birds) instead of four. */
  bird?: boolean;
}
const LOOKS: Record<AnimalKind, Look> = {
  sheep: { body: '#f5f5f4', head: '#3f3f46', leg: '#3f3f46', size: 1 },
  cow: { body: '#fafaf9', head: '#fafaf9', leg: '#57534e', size: 1.25 },
  hen: { body: '#fafaf9', head: '#fafaf9', leg: '#f59e0b', size: 0.6, bird: true },
  rabbit: { body: '#e7e5e4', head: '#e7e5e4', leg: '#d6d3d1', size: 0.6 },
  deer: { body: '#b45309', head: '#b45309', leg: '#78350f', size: 1.05 },
  duck: { body: '#fde047', head: '#fde047', leg: '#f97316', size: 0.6, bird: true },
  dog: { body: '#d6a76c', head: '#d6a76c', leg: '#b07d45', size: 0.8 },
  donkey: { body: '#a8a29e', head: '#a8a29e', leg: '#57534e', size: 1.2 },
  camel: { body: '#d6a55f', head: '#d6a55f', leg: '#b98545', size: 1.55 },
};

export function animal(kind: AnimalKind): Animal {
  const g = new THREE.Group() as Animal;
  g.kind = kind;
  const L = LOOKS[kind];
  const body = new THREE.Group();
  const head = new THREE.Group();
  const legs: THREE.Mesh[] = [];
  if (L.bird) {
    body.add(ball(0.42, L.body, 0, 0.62, 0, 1, 0.9, 1.15));
    body.add(ball(0.2, L.body, 0, 0.75, -0.42, 0.8, 1.1, 1)); // tail
    head.add(ball(0.26, L.head, 0, 0, 0));
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.24, 6).rotateX(Math.PI / 2), mat(kind === 'duck' ? '#f97316' : '#f59e0b'));
    beak.position.set(0, -0.03, 0.27);
    beak.castShadow = true;
    if (kind === 'duck') beak.scale.set(1.8, 0.6, 1);
    head.add(beak);
    if (kind === 'hen') head.add(ball(0.08, '#dc2626', 0, 0.24, 0.02, 0.8, 1.2, 1.6));
    head.position.set(0, 1.08, 0.3);
    for (const x of [-0.15, 0.15]) legs.push(stick(0.04, 0.35, L.leg, x, 0.18, 0));
  } else {
    // A camel stands taller on longer legs.
    const up = kind === 'camel' ? 0.42 : 0;
    body.add(ball(0.55, L.body, 0, 0.78 + up, 0, 0.95, 0.85, 1.3));
    head.add(ball(0.36, L.head, 0, 0, 0, ...(up ? ([0.72, 0.72, 0.95] as const) : [])));
    head.position.set(0, 1.12 + up * 1.7, 0.68 + up);
    for (const [x, z] of [[0.28, 0.38], [-0.28, 0.38], [0.28, -0.38], [-0.28, -0.38]] as const) legs.push(stick(0.08, 0.5 + up, L.leg, x, (0.5 + up) / 2, z));
    if (kind === 'camel') {
      // The hump behind a red blanket, and a long bent neck that nods with the head.
      body.add(ball(0.32, L.body, 0, 1.66, -0.12, 0.8, 1.05, 1));
      body.add(ball(0.5, '#b91c1c', 0, 1.27, -0.1, 1.12, 0.72, 0.85), ball(0.5, '#facc15', 0, 1.22, -0.1, 1.14, 0.5, 0.92));
      for (const [y, z, r] of [[-0.2, -0.2, 0.2], [-0.42, -0.3, 0.22], [-0.64, -0.42, 0.25]] as const) head.add(ball(r, L.body, 0, y, z));
      head.add(ball(0.17, '#e7c48d', 0, -0.07, 0.3, 1.1, 0.8, 1));
      for (const sx of [-1, 1]) head.add(ball(0.08, L.leg, sx * 0.2, 0.25, -0.1, 0.7, 1.3, 0.6));
    }
    if (kind === 'sheep') {
      for (const [x, y, z] of [[0.3, 0.85, 0.3], [-0.3, 0.85, 0.3], [0.3, 0.85, -0.32], [-0.3, 0.85, -0.32], [0, 1.1, 0]] as const) body.add(ball(0.38, '#f5f5f4', x, y, z));
      head.add(ball(0.12, '#3f3f46', 0.27, 0.06, -0.05, 1.6, 0.6, 0.8), ball(0.12, '#3f3f46', -0.27, 0.06, -0.05, 1.6, 0.6, 0.8));
    }
    if (kind === 'cow') {
      body.add(ball(0.22, '#292524', 0.36, 0.92, 0.1, 0.5, 1, 1.2), ball(0.2, '#292524', -0.3, 0.8, -0.3, 0.5, 1, 1));
      head.add(ball(0.2, '#fda4af', 0, -0.12, 0.28, 1.3, 0.8, 0.8));
      for (const sx of [-1, 1]) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.22, 6), mat('#fef3c7'));
        horn.position.set(sx * 0.22, 0.32, -0.05);
        horn.rotation.z = -sx * 0.5;
        horn.castShadow = true;
        head.add(horn);
      }
    }
    if (kind === 'rabbit') {
      for (const sx of [-1, 1]) head.add(ball(0.09, '#e7e5e4', sx * 0.12, 0.42, -0.05, 0.9, 3.2, 0.7));
      body.add(ball(0.14, '#fafaf9', 0, 0.85, -0.68));
    }
    if (kind === 'deer') {
      for (const sx of [-1, 1]) {
        const a = stick(0.03, 0.45, '#78350f', sx * 0.18, 0.45, -0.05);
        a.rotation.z = -sx * 0.35;
        const b = stick(0.025, 0.2, '#78350f', sx * 0.3, 0.6, 0.05);
        b.rotation.x = 0.6;
        head.add(a, b);
      }
      for (const [x, z] of [[0.25, 0.1], [-0.2, -0.2], [0.1, -0.4], [-0.3, 0.25]] as const) body.add(ball(0.06, '#fef3c7', x, 1.18, z));
    }
    if (kind === 'dog') {
      for (const sx of [-1, 1]) head.add(ball(0.12, '#92400e', sx * 0.3, 0.02, -0.02, 0.6, 1.5, 0.9));
      head.add(ball(0.08, '#18181b', 0, -0.02, 0.36));
      const tail = stick(0.05, 0.4, L.body, 0, 1.05, -0.75);
      tail.rotation.x = -0.6;
      body.add(tail);
    }
    if (kind === 'donkey') {
      for (const sx of [-1, 1]) head.add(ball(0.08, '#78716c', sx * 0.14, 0.45, -0.08, 0.9, 3, 0.7));
      head.add(ball(0.2, '#d6d3d1', 0, -0.1, 0.3, 1.1, 0.8, 0.9));
      body.add(ball(0.12, '#44403c', 0, 1.25, 0.25, 0.6, 0.8, 2.6)); // mane
    }
    // Eyes for the fluffy ones.
    if (kind !== 'sheep') for (const sx of [-1, 1]) head.add(ball(0.05, '#18181b', sx * 0.16, 0.08, kind === 'camel' ? 0.24 : 0.3));
  }
  if (L.bird) for (const sx of [-1, 1]) head.add(ball(0.04, '#18181b', sx * 0.13, 0.06, 0.2));
  bake(body, { key: `${kind}|body` });
  bake(head, { key: `${kind}|head` });
  body.add(head);
  const rig = new THREE.Group();
  rig.add(body, ...legs);
  g.add(rig);
  g.scale.setScalar(L.size);
  const phase = Math.random() * 6;
  g.animate = (t, moving) => {
    rig.visible = !tooFar(g);
    if (!rig.visible) return;
    const k = Math.min(1, moving);
    body.position.y = Math.abs(Math.sin(t * 9 + phase)) * 0.08 * k + Math.sin(t * 1.5 + phase) * 0.015;
    head.rotation.x = Math.sin(t * 0.9 + phase) * 0.12 * (1 - k);
    legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 9 + phase + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI : 0)) * 0.5 * k));
  };
  return g;
}

/** Two of a kind side by side, as one unit that walks in the line. */
export function animalPair(kind: AnimalKind): THREE.Group & { animals: Animal[] } {
  const g = new THREE.Group() as THREE.Group & { animals: Animal[] };
  g.animals = [animal(kind), animal(kind)];
  g.animals[0].position.x = -0.65;
  g.animals[1].position.set(0.65, 0, -0.35);
  g.add(...g.animals);
  return g;
}
