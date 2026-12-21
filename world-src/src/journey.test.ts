import { describe, expect, it } from 'vitest';
import { LANDMARKS, buildIsland, heightAt, landMargin } from './island';
import { DEEDS, LAYERS, PIECE, STOPS, cutPiece, inPiece, journeyDone, layersAt, readJourney, tallest, tiltPoint } from './journey';
import { isTrial } from './trials';

const piece = cutPiece(buildIsland());

describe('the blank map: five buildings, one story', () => {
  it('starts and ends at the lookout and calls at every other building once', () => {
    expect(STOPS.map((s) => s.key)).toEqual(['map', 'qa', 'sql', 'api', 'twin', 'map']);
    expect(new Set(STOPS.map((s) => s.key)).size).toBe(LANDMARKS.length);
    for (const s of STOPS) expect(isTrial(s.key)).toBe(true);
    expect(DEEDS.map((d) => d.key).sort()).toEqual(LANDMARKS.map((l) => l.key).sort());
  });
  it('puts one layer back at a time', () => {
    expect(LAYERS).toEqual(['shape', 'record', 'tile', 'pipe', 'height']);
    expect(layersAt(0)).toEqual([]);
    expect(layersAt(1)).toEqual([]);
    expect(layersAt(3)).toEqual(['shape', 'record']);
    expect(layersAt(STOPS.length)).toEqual(LAYERS);
  });
  it('moves on only at the building the map waits for, and ends after the last', () => {
    let s = readJourney(null);
    expect(journeyDone(s, 'qa')).toBe(s);
    for (const stop of STOPS) {
      expect(s.finished).toBe(false);
      s = journeyDone(s, stop.key);
    }
    expect(s).toEqual({ step: STOPS.length, finished: true });
    expect(journeyDone(s, 'map')).toBe(s);
  });
  it('picks up where the visitor left, and starts over from anything odd', () => {
    expect(readJourney({ step: 3, finished: false })).toEqual({ step: 3, finished: false });
    for (const odd of [null, 7, 'x', {}, { step: -1 }, { step: 2.5 }, { step: 99 }, { step: '2' }]) expect(readJourney(odd)).toEqual({ step: 0, finished: false });
    // A finished map can be played again from the start and stays finished.
    const again = readJourney({ step: STOPS.length, finished: true });
    expect(again).toEqual({ step: 0, finished: true });
    expect(journeyDone(again, 'map').finished).toBe(true);
  });
});

describe('the piece itself', () => {
  it('is a real neighbourhood of the island, on land', () => {
    for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const [x, z] = [PIECE.x + i * PIECE.size, PIECE.z + j * PIECE.size];
      expect(landMargin(x, z)).toBeGreaterThan(0);
      expect(heightAt(x, z)).toBeGreaterThan(0);
    }
    expect(piece.buildings.filter((b) => b.inside).length).toBeGreaterThanOrEqual(10);
    expect(piece.buildings.some((b) => !b.inside)).toBe(true);
    expect(piece.buildings.every((b) => b.inside === inPiece(b.x, b.z))).toBe(true);
    expect(piece.roads.length).toBeGreaterThan(0);
  });
  it('has one building clearly taller than the rest, and not the widest: only 3D gives it away', () => {
    const top = piece.buildings[tallest(piece)];
    const inside = piece.buildings.filter((b) => b.inside && b !== top);
    expect(top.inside).toBe(true);
    for (const b of inside) expect(top.floors - b.floors).toBeGreaterThanOrEqual(5);
    expect(inside.some((b) => b.hx * b.hz > top.hx * top.hz)).toBe(true);
  });
  it('hides height from above, shows it in 3D and keeps the place in the middle', () => {
    expect(tiltPoint(130, -40, 0, 0)).toEqual(tiltPoint(130, -40, 15, 0).map((v) => v + 0));
    expect(tiltPoint(130, -40, 15, 1)[1]).toBeLessThan(tiltPoint(130, -40, 0, 1)[1] - 10);
    for (const t of [0, 0.5, 1]) for (const v of tiltPoint(PIECE.x + 50, PIECE.z + 50, 0, t)) expect(v).toBeCloseTo(0);
  });
});
