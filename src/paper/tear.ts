/**
 * Torn paper edges as CSS clip-path polygons.
 *
 * Points sit at a percentage along each side but a pixel distance in from it,
 * so a tear keeps its real size however wide the paper gets. Nothing here runs
 * while animating, unlike the SVG filters used for the videos.
 */

/** How many tear points each side needs. More for longer edges. */
export const SHAPES = {
  chip: { across: 34, down: 9 },
  card: { across: 44, down: 24 },
  sheet: { across: 90, down: 70 },
} as const;

export type Shape = keyof typeof SHAPES;

/** Small seeded random generator (mulberry32). */
export function random(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A stable seed from a label, so each piece keeps its own tear. */
export function seedFrom(label: string): number {
  let h = 2166136261;
  for (const ch of label) h = Math.imul(h ^ ch.codePointAt(0)!, 16777619);
  return h >>> 0;
}

export interface TearOptions {
  seed: number;
  shape?: Shape;
  /** Pixels between the box and the shallowest point of the tear. */
  inset?: number;
  /** Extra pixels the tear can bite inward. */
  depth?: number;
}

export function tearPolygon({ seed, shape = 'chip', inset = 0, depth = 4 }: TearOptions): string {
  const rnd = random(seed);
  const { across, down } = SHAPES[shape];

  // A slow wave plus fine jitter: long uneven edges with small rips in them.
  const side = (count: number) => {
    const phase = rnd() * 6.28;
    const waves = 1.5 + rnd() * 2;
    return Array.from({ length: count }, (_, i) => {
      const jitter = i === 0 ? 0 : (rnd() - 0.5) * 0.7;
      const along = ((i + jitter) / count) * 100;
      const wave = 0.5 + 0.5 * Math.sin(phase + (i / count) * waves * 6.28);
      const bite = inset + depth * (0.4 * wave + 0.6 * rnd());
      return { along: along.toFixed(2), bite: bite.toFixed(1) };
    });
  };

  const far = (px: string) => `calc(100% - ${px}px)`;
  const back = (pct: string) => `${(100 - Number(pct)).toFixed(2)}%`;
  // Points stay clear of the corners, or neighbouring sides cross and leave nicks.
  const corner = (inset + depth).toFixed(1);
  const clear = (pct: string) => `clamp(${corner}px, ${pct}, ${far(corner)})`;
  const x = (i: number, along: string, bite: string) => (i === 0 ? `${bite}px` : clear(`${along}%`));
  const xBack = (i: number, along: string, bite: string) => (i === 0 ? far(bite) : clear(back(along)));

  return `polygon(${[
    ...side(across).map((p, i) => `${x(i, p.along, p.bite)} ${p.bite}px`),
    ...side(down).map((p, i) => `${far(p.bite)} ${x(i, p.along, p.bite)}`),
    ...side(across).map((p, i) => `${xBack(i, p.along, p.bite)} ${far(p.bite)}`),
    ...side(down).map((p, i) => `${p.bite}px ${xBack(i, p.along, p.bite)}`),
  ].join(', ')})`;
}

/**
 * One half of a page ripped down the middle. Both halves share the same line.
 * `back` pulls the edge away from the rip, so a white half can show behind a coloured one.
 */
export function ripPolygon(half: 'left' | 'right', seed: number, back = 0): string {
  const rnd = random(seed);
  const rough = random(seed + back + (half === 'left' ? 1 : 2));
  const steps = 44;
  const line = Array.from({ length: steps + 1 }, (_, i) => {
    const middle = Math.sin(i * 0.45 + seed) * 16 + (rnd() - 0.5) * 16;
    const edge = back ? (back + (rough() - 0.5) * back) * (half === 'left' ? -1 : 1) : 0;
    return `calc(50% + ${(middle + edge).toFixed(1)}px) ${((i / steps) * 100).toFixed(2)}%`;
  });
  return half === 'left' ? `polygon(0 0, ${line.join(', ')}, 0 100%)` : `polygon(100% 0, ${line.join(', ')}, 100% 100%)`;
}
