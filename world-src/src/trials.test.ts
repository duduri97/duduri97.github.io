import { describe, expect, it } from 'vitest';
import { LANDMARKS } from './island';
import {
  CARDS, INDEX_READS, PIPES, READS_PER_TURN, RUPTURES, SCAN_READS, SHAPES, TRIALS, checkShape, isTrial, judgeValves, moveVertex, supply,
  turnPages, valvesFor, type Pt,
} from './trials';

describe('trials', () => {
  it('belong to three of the project buildings', () => {
    expect(TRIALS.map((t) => t.key)).toEqual(['qa', 'sql', 'twin']);
    for (const t of TRIALS) expect(LANDMARKS.some((l) => l.key === t.key && l.place === t.place)).toBe(true);
    expect(isTrial('qa')).toBe(true);
    expect(isTrial('map')).toBe(false);
  });
});

describe('twisted shapes (inspection hall)', () => {
  const square: Pt[] = [[100, 100], [300, 100], [300, 250], [100, 250]];
  it('passes a plain shape and measures it', () => {
    expect(checkShape(square)).toEqual({ ok: true, area: 30000 });
  });
  it('points at the spot where a bow tie crosses itself', () => {
    const r = checkShape([[100, 100], [300, 250], [300, 100], [100, 250]]);
    expect(r).toMatchObject({ ok: false, reason: 'cross' });
    if (!r.ok) expect(r.at.map(Math.round)).toEqual([200, 175]);
  });
  it('rejects a corner resting on another edge, a spike and a flat shape', () => {
    expect(checkShape([[100, 100], [300, 100], [300, 250], [200, 102], [100, 250]]).ok).toBe(false);
    expect(checkShape([[100, 100], [300, 100], [500, 101], [300, 102], [100, 250]]).ok).toBe(false);
    expect(checkShape([[100, 100], [300, 100], [300, 109], [100, 109]])).toMatchObject({ ok: false, reason: 'flat' });
  });
  it('starts every puzzle twisted, and one dragged corner is enough to fix each', () => {
    for (const s of SHAPES) {
      expect(checkShape(s.points).ok).toBe(false);
      let fixed = false;
      for (let i = 0; i < s.points.length; i++)
        for (let x = 40; x <= 600; x += 40) for (let y = 40; y <= 320; y += 40) fixed ||= checkShape(moveVertex(s.points, i, [x, y])).ok;
      expect(fixed, s.name).toBe(true);
    }
  });
  it('keeps a dragged corner on the floor and leaves the original alone', () => {
    const moved = moveVertex(square, 0, [-50, 999]);
    expect(moved[0]).toEqual([24, 336]);
    expect(square[0]).toEqual([100, 100]);
  });
});

describe('library', () => {
  it('uses the numbers measured in sql-tuning-lab', () => {
    expect([SCAN_READS, INDEX_READS]).toEqual([281, 23]);
  });
  it('turns the whole shelf in a handful of presses and never past the end', () => {
    let read = 0;
    let presses = 0;
    while (read < SCAN_READS) {
      read = turnPages(read);
      presses += 1;
    }
    expect(read).toBe(281);
    expect(presses).toBeLessThanOrEqual(6);
    expect(turnPages(281)).toBe(281);
    expect(READS_PER_TURN).toBeGreaterThan(0);
  });
  it('has one right index card, in the order of the real index', () => {
    const right = CARDS.filter((c) => c.right);
    expect(right).toHaveLength(1);
    expect(right[0].columns).toBe('account_no, status, sent_at DESC, id DESC');
    for (const c of CARDS) expect(c.note.length).toBeGreaterThan(5);
  });
});

describe('burst pipe (control centre)', () => {
  // What simulatePipeBreak('WATER', …) in realtime-3d-twin answers for every pipe.
  const REAL: [string, string[], number][] = [
    ['PW-1', ['V-W1'], 850], ['PW-2', ['V-W1', 'V-W2', 'V-W3'], 850], ['PW-3', ['V-W1', 'V-W2', 'V-W3'], 850], ['PW-4', ['V-W1', 'V-W2', 'V-W3'], 850],
    ['PW-5', ['V-W2'], 300], ['PW-6', ['V-W2'], 300], ['PW-7', ['V-W3'], 550], ['PW-8', ['V-W3'], 550],
  ];
  it('gives the same valves and households as the real project', () => {
    expect(PIPES.map((p) => p.id)).toEqual(REAL.map((r) => r[0]));
    for (const [pipe, valves, homes] of REAL) {
      expect([...valvesFor(pipe)].sort()).toEqual(valves);
      expect(supply(pipe, new Set(valves)).homes).toBe(homes);
      // PW-1 leaves the source with no valve above it, so valves alone cannot stop that one.
      expect(judgeValves(pipe, new Set(valves)).verdict).toBe(pipe === 'PW-1' ? 'leak' : 'ok');
    }
  });
  it('tells a leak, a one-sided cut and a cut that is too wide apart', () => {
    expect(judgeValves('PW-5', new Set()).verdict).toBe('leak');
    expect(judgeValves('PW-5', new Set(['V-W3'])).verdict).toBe('leak');
    expect(judgeValves('PW-5', new Set(['V-W1'])).verdict).toBe('wide');
    expect(judgeValves('PW-5', new Set(['V-W1', 'V-W2'])).verdict).toBe('wide');
    expect(judgeValves('PW-2', new Set(['V-W1'])).verdict).toBe('back');
    expect(judgeValves('PW-2', new Set(['V-W2', 'V-W3'])).verdict).toBe('leak');
  });
  it('shows water reaching the break until the valve is shut', () => {
    expect(supply('PW-5', new Set()).wet.has('PW-5')).toBe(true);
    expect(supply('PW-5', new Set(['V-W2'])).wet.has('PW-5')).toBe(false);
    expect(supply('PW-5', new Set(['V-W2'])).wet.has('PW-7')).toBe(true);
  });
  it('asks about pipes with different answers', () => {
    for (const r of RUPTURES) expect(judgeValves(r.pipe, valvesFor(r.pipe)).verdict).toBe('ok');
    expect(new Set(RUPTURES.map((r) => [...valvesFor(r.pipe)].sort().join())).size).toBe(RUPTURES.length);
  });
});
