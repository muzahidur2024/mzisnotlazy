import { describe, expect, it } from 'vitest';
import { FACES, MOODS, MOOD_LIST, type FaceName } from '../../src/mz/moods';
import { blinkDelay, gazeToward, limb, pupilAt, threadPath } from '../../src/mz/motion';
import { reactionFor, ZONES } from '../../src/mz/reactions';

const numbers = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number);
const tip = (d: string) => numbers(d).slice(-2) as [number, number];

describe('moods', () => {
  it('has the nine named moods from the emotion sheet, in order', () => {
    expect(MOOD_LIST.map((m) => MOODS[m].label)).toEqual([
      'Zoned out', 'Overwhelmed', '“I’m fine”', 'Guilty', 'Shut down', 'Hurt', 'Hyperfocused', 'Restless', 'Understood',
    ]);
  });
});

describe('gaze', () => {
  it('looks straight ahead when the target is on his face', () => {
    expect(gazeToward({ x: 50, y: 50 }, { x: 50, y: 50 })).toEqual({ x: 0, y: 0 });
  });
  it('points at the target and never goes past 1', () => {
    const g = gazeToward({ x: 0, y: 0 }, { x: 3000, y: -4000 });
    expect(g.x).toBeCloseTo(0.6);
    expect(g.y).toBeCloseTo(-0.8);
  });
  it('is gentler for near targets', () => {
    expect(gazeToward({ x: 0, y: 0 }, { x: 50, y: 0 }, 200).x).toBeCloseTo(0.25);
  });
});

describe('pupils', () => {
  const eyes = (Object.keys(FACES) as FaceName[]).flatMap((n) => (FACES[n].eyes ?? []).map((e) => [n, e] as const));
  it.each(eyes)('%s: rests where the drawing puts it', (_, eye) => {
    expect(pupilAt(eye, { x: 0, y: 0 }, 1)).toEqual({ x: eye.dx, y: eye.dy });
  });
  it.each(eyes)('%s: stays inside the white of the eye', (_, eye) => {
    for (let a = 0; a < 6.3; a += 0.3) {
      const p = pupilAt(eye, { x: Math.cos(a), y: Math.sin(a) }, 1);
      expect((p.x / eye.rx) ** 2 + (p.y / eye.ry) ** 2).toBeLessThan(1);
    }
  });
});

describe('pink thread', () => {
  it('matches the drawing at rest', () => {
    expect(threadPath()).toBe('M2,-104 C-6,-116 14,-124 9,-112 C4,-105 -4,-126 12,-133');
  });
  it('bends toward what caught his attention, with its root fixed', () => {
    const rest = tip(threadPath())[0];
    expect(tip(threadPath({ bend: 1 }))[0]).toBeGreaterThan(rest + 6);
    expect(tip(threadPath({ bend: -1 }))[0]).toBeLessThan(rest - 6);
    expect(numbers(threadPath({ bend: 1 })).slice(0, 2)).toEqual([2, -104]);
  });
  it('hangs down when limp, and a limp thread follows nothing', () => {
    expect(tip(threadPath({ limp: 1 }))[1]).toBeGreaterThan(-104);
    expect(threadPath({ limp: 1, bend: 1 })).toBe(threadPath({ limp: 1 }));
  });
});

describe('limbs', () => {
  it('reaches the hand when it can', () => {
    const { joint, end } = limb([0, 0], [30, 40], 36, 35, 1);
    expect(end[0]).toBeCloseTo(30);
    expect(end[1]).toBeCloseTo(40);
    expect(Math.hypot(...joint)).toBeCloseTo(36);
  });
  it('stretches straight, not longer, when it cannot', () => {
    expect(Math.hypot(...limb([0, 0], [500, 0], 36, 35, 1).end)).toBeLessThanOrEqual(71);
  });
});

describe('blinking', () => {
  it('waits between 2 and 6 seconds', () => {
    expect(blinkDelay(0)).toBeGreaterThanOrEqual(2);
    expect(blinkDelay(0.999)).toBeLessThanOrEqual(6);
  });
});

describe('tap reactions', () => {
  const all = MOOD_LIST.flatMap((m) => ZONES.flatMap((z) => [0, 1, 2, 3].map((n) => reactionFor(m, z, n))));
  it('always says something and pulls a face that exists', () => {
    for (const r of all) {
      expect(r.line.length).toBeGreaterThan(2);
      expect(FACES[r.face]).toBeDefined();
    }
  });
  it('does not repeat itself on the next tap', () => {
    for (const m of MOOD_LIST) for (const z of ZONES) expect(reactionFor(m, z, 0).line).not.toBe(reactionFor(m, z, 1).line);
  });
  it('never makes him perform when he is shut down', () => {
    for (const z of ZONES) expect(reactionFor('shutdown', z, 0)).toMatchObject({ face: 'shutdown', move: 'stir' });
  });
  it('avoids words we do not use', () => {
    for (const r of all) expect(r.line).not.toMatch(/crazy|lazy|suffer|superpower/i);
  });
});
