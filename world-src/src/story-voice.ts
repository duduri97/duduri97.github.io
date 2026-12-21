/**
 * "엘리야와 작은 소리": a lone tree with bread and water, a cave near the top of the lookout hill,
 * wind, shaking ground and fire passing by, then quiet; a young farmer with two cows below. Who
 * speaks is never drawn: only light gathers around whoever stands still. Procedural meshes only.
 */
import * as THREE from 'three';
import { animal } from './animals';
import { bake } from './batch';
import { heightAt } from './island';
import { glow } from './story-extra';
import { dot, face, goTo, person, pool, soft, someone, stand } from './story-star';
import { ease, lambert, mesh } from './story-view';
import { BREAD_SPOT, BROOM_TREE, CAVE, CAVE_FRONT, ELISHA } from './story';
import { HUSH, NOISES, type Listening } from './story-play';

type Point = [number, number];
export interface VoiceView extends THREE.Group {
  setActive(on: boolean): void;
  reset(done: boolean): void;
  eat(): void;
  /** The cloak is on the young farmer's shoulders and he comes along. */
  follow(): void;
  /** How much the ground shakes the view now, 0…1. */
  shake(): number;
  update(t: number, dt: number, now: { me: Point; listening: Listening | null }): void;
}

/** A cloak hanging down the back. */
export function cloak(): THREE.Group {
  const g = new THREE.Group();
  const cape = mesh(new THREE.CylinderGeometry(0.4, 0.62, 1.05, 16, 1, true, Math.PI * 0.55, Math.PI * 0.9), lambert('#8a6a45', { side: THREE.DoubleSide }));
  cape.position.set(0, 0.72, -0.06);
  const collar = mesh(new THREE.TorusGeometry(0.36, 0.09, 8, 18).rotateX(Math.PI / 2), lambert('#6f5334'));
  collar.position.set(0, 1.22, 0);
  g.add(cape, collar);
  return g;
}

function broomTree(): THREE.Group {
  const g = new THREE.Group();
  const trunk = mesh(new THREE.CylinderGeometry(0.26, 0.42, 2.6, 8), lambert('#7a5a3c'));
  trunk.position.y = 1.3;
  trunk.rotation.z = -0.1;
  g.add(trunk);
  const leaf = [lambert('#8fae5d'), lambert('#a3bf6b'), lambert('#7d9c4f')];
  for (const [x, y, z, r, c] of [[0.2, 3.5, 0, 1.7, 0], [1.7, 3, 0.4, 1.25, 1], [-1.3, 3.1, -0.3, 1.2, 2], [0.5, 3.1, 1.3, 1.1, 1], [0.7, 3.2, -1.3, 1.1, 2]]) {
    const b = mesh(new THREE.SphereGeometry(r, 12, 9), leaf[c]);
    b.scale.y = 0.68;
    b.position.set(x, y, z);
    g.add(b);
  }
  bake(g);
  stand(g, BROOM_TREE);
  return g;
}

/** Bread baked on hot stones, and a jar of water. */
function breakfast(): THREE.Group {
  const g = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const s = mesh(new THREE.DodecahedronGeometry(0.2), lambert(i % 2 ? '#78716c' : '#57534e'));
    s.position.set(Math.cos(i * 1.05) * 0.42, 0.12, Math.sin(i * 1.05) * 0.42);
    g.add(s);
  }
  const ember = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.1, 12), lambert('#7c2d12', { emissive: '#f97316', emissiveIntensity: 0.9 }), false);
  ember.position.y = 0.1;
  const loaf = mesh(new THREE.SphereGeometry(0.36, 12, 8), lambert('#d99a4e'));
  loaf.scale.y = 0.45;
  loaf.position.y = 0.32;
  const jar = mesh(new THREE.SphereGeometry(0.3, 12, 9), lambert('#b45f3a'));
  jar.scale.y = 1.2;
  jar.position.set(1, 0.36, 0.1);
  const neck = mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.26, 10), lambert('#9a4e2e'));
  neck.position.set(1, 0.78, 0.1);
  g.add(ember, loaf, jar, neck);
  bake(g);
  stand(g, [(BROOM_TREE[0] + BREAD_SPOT[0]) / 2, BROOM_TREE[1] + 0.2]);
  return g;
}

/** A heap of boulders with a dark opening to the south. */
function cave(): THREE.Group {
  const g = new THREE.Group();
  const rock = ['#8d8a84', '#a09c94', '#77746e'].map((c) => lambert(c, { flatShading: true }));
  const boulder = (x: number, y: number, z: number, r: number, c: number, sy = 0.85) => {
    const b = mesh(new THREE.IcosahedronGeometry(r, 1), rock[c]);
    b.scale.y = sy;
    b.position.set(x, y, z);
    b.rotation.set(x, r, z);
    g.add(b);
  };
  boulder(0, 2.6, -1.4, 4.4, 0);
  boulder(-3.8, 1.5, 0.4, 2.9, 1);
  boulder(3.8, 1.6, 0.2, 2.8, 2);
  boulder(0.4, 4.7, 0.8, 2.3, 1, 0.65);
  boulder(-5.2, 0.5, 2.3, 1.2, 2);
  boulder(5.1, 0.5, 2.5, 1.1, 0);
  const mouth = mesh(new THREE.CircleGeometry(1.75, 22), new THREE.MeshBasicMaterial({ color: '#1c1917' }), false);
  mouth.scale.y = 1.35;
  mouth.position.set(0, 1.3, 3.62);
  const rim = mesh(new THREE.TorusGeometry(1.85, 0.42, 7, 20, Math.PI * 1.1).rotateZ(-Math.PI * 0.05), rock[2]);
  rim.scale.y = 1.35;
  rim.position.set(0, 1.3, 3.6);
  g.add(mouth, rim);
  bake(g);
  g.name = 'cave';
  stand(g, CAVE);
  return g;
}

/** A strip of turned earth that follows the slope. */
function furrow(x: number, z: number): THREE.Mesh {
  const geo = new THREE.PlaneGeometry(0.9, 9, 1, 10).rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(x + p.getX(i), z + p.getZ(i)) + 0.08);
  geo.computeVertexNormals();
  const m = mesh(geo, lambert('#7a5535'), false);
  m.position.set(x, 0, z);
  return m;
}

const STREAKS = 70;
const FLAMES = 22;
const ROCKS = 7;
const SPARKS = 16;
/** The fire passes from left to right between the cave and whoever stands before it. */
const PASS: Point = [CAVE_FRONT[0], CAVE_FRONT[1] - 3.2];

export function voiceView(calm: boolean): VoiceView {
  const g = new THREE.Group() as VoiceView;
  const meal = breakfast();
  const field = new THREE.Group();
  for (let i = 0; i < 5; i++) field.add(furrow(ELISHA[0] + 3 + i * 1.5, ELISHA[1] + 1));
  bake(field);
  g.add(broomTree(), meal, cave(), field);

  /* the wind: long thin streaks */
  const windMat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false });
  const wind = new THREE.InstancedMesh(new THREE.BoxGeometry(3.2, 0.05, 0.05), windMat, STREAKS);
  wind.frustumCulled = false;
  /* rocks rolling down, and dust */
  const rockMat = lambert('#7d7a74', { flatShading: true });
  const rocks = Array.from({ length: ROCKS }, (_, i) => {
    const r = mesh(new THREE.IcosahedronGeometry(0.5 + dot(i, 1) * 0.7, 0), rockMat);
    g.add(r);
    return r;
  });
  const dustMat = new THREE.SpriteMaterial({ map: soft, color: '#b9a486', transparent: true, opacity: 0, depthWrite: false });
  const dust = Array.from({ length: 6 }, () => {
    const s = new THREE.Sprite(dustMat);
    g.add(s);
    return s;
  });
  /* the fire */
  const flameMat = new THREE.MeshBasicMaterial({ color: '#fb923c', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const flames = new THREE.InstancedMesh(new THREE.ConeGeometry(0.8, 2.6, 7).translate(0, 1.3, 0), flameMat, FLAMES);
  flames.frustumCulled = false;
  const heat = glow('#ff8a3d', 26, 0);
  const heatPool = pool(...PASS, 15, '#ff7a2a');
  /* the quiet */
  const ring = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: soft, color: '#ffe9b0', transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }),
  );
  const at = new Float32Array(SPARKS * 3);
  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(at, 3));
  const sparkMat = new THREE.PointsMaterial({ size: 0.55, map: soft, color: '#fff3c4', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const sparks = new THREE.Points(sparkGeo, sparkMat);
  sparks.frustumCulled = false;
  for (const o of [wind, flames, heat, heatPool, ring, sparks]) o.renderOrder = 2;
  g.add(wind, flames, heat, heatPool, ring, sparks);

  /* people */
  const people = new THREE.Group();
  const young = person(someone(5, 1.2));
  const cape = cloak();
  young.o.add(cape);
  const cows = [-1, 1].map((s) => {
    const c = animal('cow');
    stand(c, [ELISHA[0] + 4.4, ELISHA[1] + s * 1.4 + 0.6]);
    c.rotation.y = Math.PI / 2;
    people.add(c);
    return c;
  });
  people.add(young.o);

  let telling = false;
  let eaten = false;
  let along = false;
  let jolt = 0;
  let hush = 0;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const pos = new THREE.Vector3();
  const size = new THREE.Vector3();

  g.setActive = (on) => {
    telling = on;
    if (on) g.add(people);
    else people.removeFromParent();
  };
  g.reset = (done) => {
    eaten = done;
    along = false;
    jolt = hush = 0;
    cape.visible = false;
    stand(young.o, ELISHA);
    young.o.rotation.y = -Math.PI / 2;
  };
  g.eat = () => (eaten = true);
  g.follow = () => {
    along = true;
    cape.visible = true;
  };
  g.shake = () => (calm ? 0 : jolt);
  g.setActive(false);
  g.reset(false);

  function drawWind(k: number, at: number): void {
    windMat.opacity = k * 0.55;
    wind.visible = k > 0.01;
    if (!wind.visible) return;
    for (let i = 0; i < STREAKS; i++) {
      const go = (dot(i, 2) * 60 + at * (calm ? 6 : 30 + dot(i, 3) * 14)) % 60;
      const x = CAVE_FRONT[0] - 30 + go;
      const z = CAVE_FRONT[1] + 5 - dot(i, 1) * 15;
      pos.set(x, heightAt(x, z) + 0.5 + dot(i, 4) * 6, z);
      wind.setMatrixAt(i, m.compose(pos, q.identity(), size.set(0.6 + dot(i, 5), 1, 1)));
    }
    wind.instanceMatrix.needsUpdate = true;
  }
  function drawQuake(k: number, through: number): void {
    jolt = k;
    dustMat.opacity = k * 0.55;
    const on = k > 0.01;
    rocks.forEach((r, i) => {
      r.visible = on;
      if (!on) return;
      // Down both sides of the cave, past whoever stands there.
      const go = through * (11 + dot(i, 2) * 6);
      const x = CAVE_FRONT[0] + (i % 2 ? 1 : -1) * (3 + dot(i, 3) * 4 + go * 0.12);
      const z = CAVE_FRONT[1] - 5 + go;
      r.position.set(x, heightAt(x, z) + 0.45 + Math.abs(Math.sin(go * 1.3 + i)) * 0.7 + Math.max(0, 1 - go / 4) * 2.4, z);
      r.rotation.set(go * 0.9, i, 0);
    });
    dust.forEach((s, i) => {
      s.visible = on;
      if (!on) return;
      const x = CAVE_FRONT[0] - 9 + i * 3.6;
      const z = CAVE_FRONT[1] - 2 + dot(i, 6) * 4;
      s.position.set(x, heightAt(x, z) + 1 + through * 2, z);
      s.scale.setScalar(5 + through * 4);
    });
  }
  function drawFire(k: number, through: number, t: number): void {
    flameMat.opacity = k * 0.85;
    flames.visible = heat.visible = heatPool.visible = k > 0.01;
    if (!flames.visible) return;
    const front = PASS[0] - 22 + through * 44;
    for (let i = 0; i < FLAMES; i++) {
      const x = front - 9 + (i / FLAMES) * 18;
      const z = PASS[1] - 1 + dot(i, 1) * 2;
      const h = 0.7 + dot(i, 2) * 0.9 + (calm ? 0 : Math.sin(t * (7 + dot(i, 3) * 5) + i) * 0.28);
      pos.set(x, heightAt(x, z) - 0.1, z);
      flames.setMatrixAt(i, m.compose(pos, q.identity(), size.set(1, h, 1)));
    }
    flames.instanceMatrix.needsUpdate = true;
    heat.position.set(front, heightAt(front, PASS[1]) + 2, PASS[1]);
    heat.material.opacity = k * 0.32;
    heatPool.material.opacity = k * 0.45;
  }
  function drawHush(me: Point, t: number): void {
    ring.visible = sparks.visible = hush > 0.01;
    if (!ring.visible) return;
    const y = heightAt(...me);
    ring.position.set(me[0], y + 0.25, me[1]);
    ring.scale.setScalar(3 + 8 * ease(hush));
    ring.material.opacity = 0.85 * hush;
    sparkMat.opacity = hush;
    const drift = calm ? 0 : t;
    for (let i = 0; i < SPARKS; i++) {
      const a = dot(i, 1) * Math.PI * 2 + drift * 0.3;
      const r = 0.9 + (1 - ease(hush)) * 5 + dot(i, 2) * 1.6;
      at.set([me[0] + Math.cos(a) * r, y + 0.4 + ((dot(i, 3) * 3 + drift * 0.35) % 3), me[1] + Math.sin(a) * r], i * 3);
    }
    sparkGeo.attributes.position.needsUpdate = true;
  }

  g.update = (t, dt, { me, listening }) => {
    meal.visible = !eaten;
    const l = telling ? listening : null;
    const noise = l && l.phase < NOISES.length ? NOISES[l.phase] : null;
    const through = noise ? Math.min(1, l!.at / noise.seconds) : 0;
    // Swells in the middle of its time, gone at both ends.
    const loud = (key: string) => (noise?.key === key ? Math.sin(Math.PI * through) : 0);
    drawWind(loud('wind'), l?.at ?? 0);
    drawQuake(loud('quake'), through);
    drawFire(loud('fire'), through, t);
    const goal = l && l.phase >= NOISES.length ? 0.15 + 0.85 * (l.still / HUSH) : 0;
    hush += (goal - hush) * Math.min(1, dt * 3);
    drawHush(me, t);

    if (!telling) return;
    cows.forEach((c, i) => c.animate(t + i * 2, 0));
    const { x, z } = young.o.position;
    const d = Math.hypot(me[0] - x, me[1] - z);
    // Stays a few steps from the walker, never on the same spot.
    if (along && d > 3 && !goTo(young, [me[0] + ((x - me[0]) / d) * 2.4, me[1] + ((z - me[1]) / d) * 2.4], t, dt, 9)) return;
    if (d < 14) face(young.o, me);
    young.move(t, 0, along ? 1 : 0);
  };
  return g;
}
