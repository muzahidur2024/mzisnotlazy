import { describe, expect, it } from 'vitest';
import { timeOfDay } from '../../src/lib/daytime';
import { MENU, MORE, PLACES, type PlaceId } from '../../src/places';
import { ripPolygon } from '../../src/paper/tear';

describe('time of day', () => {
  it('covers every hour', () => {
    const day = Array.from({ length: 24 }, (_, h) => timeOfDay(h));
    expect(day.slice(6, 17).every((t) => t === 'day')).toBe(true);
    expect(day.slice(17, 20).every((t) => t === 'evening')).toBe(true);
    expect([...day.slice(20), ...day.slice(0, 6)].every((t) => t === 'night')).toBe(true);
  });
  it('still works as text, because it runs in the page head before anything loads', () => {
    expect(new Function(`return (${timeOfDay.toString()})(23)`)()).toBe('night');
  });
});

describe('places', () => {
  const ids = Object.keys(PLACES) as PlaceId[];
  it('keeps the plain menu in the agreed order', () => {
    expect(MENU.map((id) => PLACES[id].menu)).toEqual(['Tips', 'Test', 'Toys', 'Street', 'Help']);
  });
  it('puts every place in the menu or under More, once', () => {
    expect([...MENU, ...MORE].sort()).toEqual([...ids].sort());
  });
  it('gives every place its own title and note', () => {
    for (const field of ['title', 'note', 'description'] as const) expect(new Set(ids.map((id) => PLACES[id][field])).size).toBe(ids.length);
  });
});

describe('the rip down the middle of a page', () => {
  const xs = (shape: string) => [...shape.matchAll(/calc\(50% \+ (-?[\d.]+)px\) (-?[\d.]+)%/g)].map((m) => [Number(m[1]), m[2]]);
  it('has two halves that fit together exactly', () => {
    expect(xs(ripPolygon('left', 7))).toEqual(xs(ripPolygon('right', 7)));
    expect(xs(ripPolygon('left', 7)).length).toBeGreaterThan(30);
  });
  it('can hold its colour back to leave a white torn edge', () => {
    const edge = xs(ripPolygon('left', 7));
    xs(ripPolygon('left', 7, 9)).forEach(([x], i) => expect(Number(x)).toBeLessThan(Number(edge[i]![0])));
    xs(ripPolygon('right', 7, 9)).forEach(([x], i) => expect(Number(x)).toBeGreaterThan(Number(edge[i]![0])));
  });
});
