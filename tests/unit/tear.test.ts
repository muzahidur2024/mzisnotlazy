import { describe, expect, it } from 'vitest';
import { tearPolygon, seedFrom, SHAPES } from '../../src/paper/tear';

// Commas inside clamp() are not between points.
const points = (p: string) => p.slice('polygon('.length, -1).replace(/clamp\([^()]*(\([^()]*\))?[^()]*\)/g, 'c').split(', ');

describe('tearPolygon', () => {
  it('gives the same tear for the same seed, so server and browser agree', () => {
    expect(tearPolygon({ seed: 7 })).toBe(tearPolygon({ seed: 7 }));
  });
  it('gives different pieces different tears', () => {
    expect(tearPolygon({ seed: 7 })).not.toBe(tearPolygon({ seed: 8 }));
  });
  it('has points on all four sides for every shape', () => {
    for (const [name, s] of Object.entries(SHAPES)) {
      expect(points(tearPolygon({ seed: 1, shape: name as keyof typeof SHAPES })), name).toHaveLength(2 * (s.across + s.down));
    }
  });
  it('stays inside the box and never tears deeper than asked', () => {
    const nums = [...tearPolygon({ seed: 3, inset: 5, depth: 4 }).matchAll(/([\d.]+)px/g)].map((m) => Number(m[1]));
    expect(Math.min(...nums)).toBeGreaterThanOrEqual(5);
    expect(Math.max(...nums)).toBeLessThanOrEqual(9);
  });
});

describe('seedFrom', () => {
  it('is stable for a label and differs between labels', () => {
    expect(seedFrom('Tips')).toBe(seedFrom('Tips'));
    expect(seedFrom('Tips')).not.toBe(seedFrom('Test'));
  });
});
