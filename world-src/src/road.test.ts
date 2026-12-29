import { describe, expect, it } from 'vitest';
import { LANDMARKS, type LandmarkKey } from './island';
import { ORDER, type ChapterKey } from './story';
import { PROJECT_AFTER, ROAD, nextStop, partOf } from './road';

const none = new Set<LandmarkKey>();
const all = new Set<LandmarkKey>(LANDMARKS.map((l) => l.key));

describe('the road through the stories', () => {
  it('walks the Bible in its order, from the first seven days to the morning by the lake', () => {
    expect(ORDER).toEqual([
      'creation', 'noah', 'babel', 'joseph', 'sea', 'ruth', 'david', 'elijah', 'jonah', 'nehemiah',
      'star', 'cana', 'sower', 'bread', 'water', 'samaritan', 'sheep', 'home', 'zacchaeus', 'emmaus', 'shore',
    ]);
    expect(ORDER.filter((k) => partOf(k) === 'old')).toHaveLength(10);
    expect(partOf('nehemiah')).toBe('old');
    expect(partOf('star')).toBe('new');
  });

  it('meets each of the five projects once, right after its story', () => {
    expect(ROAD).toHaveLength(26);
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
    expect(nextStop(['shore'], none)).toEqual({ kind: 'story', key: 'creation' });
    expect(nextStop(['noah', 'creation'], none)?.key).toBe('babel');
    // A project already seen is not asked for again.
    expect(nextStop(['joseph'], none)?.key).toBe('api');
    expect(nextStop(['joseph'], new Set<LandmarkKey>(['api']))?.key).toBe('sea');
  });

  it('keeps what was played before the road existed', () => {
    const eight: ChapterKey[] = ['creation', 'noah', 'sea', 'cana', 'bread', 'samaritan', 'sheep', 'home'];
    expect(nextStop(eight, all)?.key).toBe('zacchaeus');
    expect(nextStop([...eight, 'zacchaeus', 'emmaus', 'shore'], all)?.key).toBe('babel');
  });
});
