import { describe, expect, it } from 'vitest';
import { LANDMARKS, WALKS, buildIsland, landMargin, pathDistance, walkWay, type LandmarkKey } from './island';
import { BoxIndex, blocked } from './player';
import { roadStars, starStory } from './road-view';
import { ORDER, STORY_BOXES, chapterDef, chapterLabel, storyCount, type ChapterKey } from './story';
import { buildVillage, routeAcross, worldColliders } from './village';
import { PROJECT_AFTER, ROAD, nextStop, partOf } from './road';

const none = new Set<LandmarkKey>();
const all = new Set<LandmarkKey>(LANDMARKS.map((l) => l.key));

describe('the road through the stories', () => {
  it('walks the Bible in its order, from the first seven days to the city without night', () => {
    expect(ORDER).toEqual([
      'creation', 'noah', 'babel', 'joseph', 'sea', 'ruth', 'david', 'elijah', 'jonah', 'nehemiah',
      'star', 'cana', 'roof', 'sower', 'bread', 'water', 'samaritan', 'sheep', 'home', 'zacchaeus', 'emmaus', 'shore',
      'pentecost', 'damascus', 'freed', 'voyage', 'newcity',
    ]);
    expect(ORDER.filter((k) => partOf(k) === 'old')).toHaveLength(10);
    expect(partOf('nehemiah')).toBe('old');
    expect(partOf('star')).toBe('new');
  });

  it('puts one quiet scene between Zacchaeus and Emmaus, without a number', () => {
    const keys = ROAD.map((s) => s.key);
    expect(keys.slice(keys.indexOf('zacchaeus'), keys.indexOf('emmaus') + 1)).toEqual(['zacchaeus', 'dawn', 'emmaus']);
    expect(ORDER).not.toContain('dawn');
    expect(partOf('dawn')).toBe('new');
    expect(chapterLabel(chapterDef('dawn'))).toBe('쉬어 가는 장면');
    expect(storyCount([...ORDER, 'dawn'])).toBe(27);
    // Whoever walked them all before it existed is still offered it.
    expect(nextStop([...ORDER], all)).toEqual({ kind: 'story', key: 'dawn' });
  });

  it('meets each of the five projects once, right after its story', () => {
    expect(ROAD).toHaveLength(33);
    const projects = ROAD.filter((s) => s.kind === 'project').map((s) => s.key);
    expect(projects).toEqual(['api', 'twin', 'sql', 'map', 'qa']);
    for (const [story, p] of Object.entries(PROJECT_AFTER)) expect(ROAD[ROAD.indexOf(p) - 1]).toEqual({ kind: 'story', key: story });
  });

  it('goes stop by stop when they are done in order, and ends', () => {
    const done: ChapterKey[] = [];
    const seen = new Set<LandmarkKey>();
    for (const want of ROAD) {
      const s = nextStop(done, seen)!;
      expect(s).toBe(want);
      if (s.kind === 'story') done.push(s.key);
      else seen.add(s.key);
    }
    expect(nextStop(done, seen)).toBeNull();
  });

  it('goes on from the story finished last, and comes back for the ones left out', () => {
    expect(nextStop(['bread'], none)).toEqual({ kind: 'story', key: 'water' });
    expect(nextStop(['newcity'], none)).toEqual({ kind: 'story', key: 'creation' });
    expect(nextStop(['noah', 'creation'], none)?.key).toBe('babel');
    // A project already seen is not asked for again.
    expect(nextStop(['joseph'], none)?.key).toBe('api');
    expect(nextStop(['joseph'], new Set<LandmarkKey>(['api']))?.key).toBe('sea');
  });

  it('keeps what was played before the road existed', () => {
    const eight: ChapterKey[] = ['creation', 'noah', 'sea', 'cana', 'bread', 'samaritan', 'sheep', 'home'];
    expect(nextStop(eight, all)?.key).toBe('zacchaeus');
    expect(nextStop([...eight, 'zacchaeus', 'emmaus', 'shore'], all)?.key).toBe('pentecost');
    // Whoever had walked all 24 is led to the three that came later, in their order.
    const old = [...ORDER.filter((k) => !['roof', 'damascus', 'voyage', 'newcity'].includes(k)), 'dawn', 'newcity'] as ChapterKey[];
    expect(nextStop(old, all)?.key).toBe('roof');
    expect(nextStop([...old, 'roof'], all)?.key).toBe('damascus');
    expect(nextStop([...old, 'roof', 'damascus'], all)?.key).toBe('voyage');
  });
});

describe('the road on the ground', () => {
  const village = buildVillage();
  const solid = new BoxIndex([...worldColliders(buildIsland(), village), ...STORY_BOXES]);
  type Point = [number, number];
  const spot = (s: (typeof ROAD)[number]): Point => (s.kind === 'story' ? chapterDef(s.key).start : LANDMARKS.find((l) => l.key === s.key)!.door);
  const every = (a: Point, b: Point, look: (x: number, z: number) => void) => {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]));
    for (let k = 0; k <= n; k++) look(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n);
  };

  it('is free of houses, trees and scenery all along, on dry land', () => {
    for (const { pts } of WALKS)
      for (let i = 1; i < pts.length; i++)
        every(pts[i - 1], pts[i], (x, z) => {
          expect(blocked(x, z, solid, 1.2), `${x.toFixed(0)},${z.toFixed(0)}`).toBe(false);
          expect(landMargin(x, z)).toBeGreaterThan(5);
        });
  });

  it('passes every Old Testament story and every project on the city island', () => {
    for (const s of ROAD.slice(0, ROAD.findIndex((r) => r.kind === 'story' && r.key === 'star'))) {
      const [x, z] = spot(s);
      expect(z, s.key).toBeLessThan(420);
      expect(pathDistance(x, z), s.key).toBeLessThan(14);
    }
  });

  it('puts each project next to the story it follows', () => {
    // The checkers' house stands across the plaza from the wall, in plain view.
    ROAD.forEach((s, i) => s.kind === 'project' && expect(Math.hypot(spot(s)[0] - spot(ROAD[i - 1])[0], spot(s)[1] - spot(ROAD[i - 1])[1]), s.key).toBeLessThan(135));
  });

  it('leads along the paths, straight over when near, and ends where it should', () => {
    expect(walkWay(0, 0, 20, 20)).toEqual([[20, 20]]);
    const way = walkWay(0, 26, 164, 396);
    expect(way.at(-1)).toEqual([164, 396]);
    expect(way).toContainEqual([0, 396]);
    for (const [i, s] of ROAD.entries()) {
      if (!i) continue;
      const pts = [spot(ROAD[i - 1]), ...routeAcross(...spot(ROAD[i - 1]), ...spot(s))];
      expect(pts.at(-1)).toEqual(spot(s));
      const long = pts.slice(1).reduce((d, p, k) => d + Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1]), 0);
      expect(long, s.key).toBeLessThan(900);
    }
  });

  it('is marked with stars, apart from each other and off the plaza', () => {
    const stars = roadStars(village.lanes);
    expect(stars.length).toBeGreaterThan(400);
    expect(Math.min(...stars.map((p) => Math.hypot(...p)))).toBeGreaterThan(16);
    const apart = stars.map((p, i) => Math.min(...stars.slice(i + 1).map((q) => Math.hypot(p[0] - q[0], p[1] - q[1]))));
    expect(Math.min(...apart)).toBeGreaterThan(2.9);
  });

  it('lets every star light up with the story it lies nearest to', () => {
    const owners = new Set(roadStars(village.lanes).map(starStory));
    for (const k of owners) expect(ORDER).toContain(k);
    // All but the few that lie well off the path light a stretch of their own.
    expect(owners.size).toBeGreaterThanOrEqual(17);
  });
});
