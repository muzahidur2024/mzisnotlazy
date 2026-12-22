/** The sums behind MZ's movement. No drawing here, so all of it can be tested. */

export interface Point { x: number; y: number }
export type Pair = [number, number];

export interface EyeSpec {
  rx: number;
  ry: number;
  /** Where the pupil rests, from the middle of the eye. */
  dx: number;
  dy: number;
  /** Pupil size. */
  pr: number;
  /** 0 open, 1 shut. */
  lid?: number;
  /** Degrees. The outer corner droops. */
  tilt?: number;
  /** How far the lower lid comes up. */
  low?: number;
  /** Height of the tears held in the eye. */
  wet?: number;
}

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Direction from him to a target, length 0 to 1. Full strength at `reach` pixels away. */
export function gazeToward(from: Point, to: Point, reach = 260): Point {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const far = Math.hypot(dx, dy);
  if (far === 0) return { x: 0, y: 0 };
  const strength = Math.min(1, far / reach) / far;
  return { x: dx * strength, y: dy * strength };
}

/** Pupil position for a gaze. At rest it is exactly where the mood's drawing has it. */
export function pupilAt(eye: EyeSpec, gaze: Point, follow: number): Point {
  const roomX = eye.rx - eye.pr;
  const roomY = eye.ry - eye.pr;
  const nx = eye.dx / roomX + gaze.x * follow;
  const ny = eye.dy / roomY + gaze.y * follow;
  const limit = Math.max(1, Math.hypot(eye.dx / roomX, eye.dy / roomY));
  const squeeze = Math.min(1, limit / (Math.hypot(nx, ny) || 1));
  return squeeze === 1 && !gaze.x && !gaze.y ? { x: eye.dx, y: eye.dy } : { x: nx * squeeze * roomX, y: ny * squeeze * roomY };
}

const THREAD: Pair[] = [[2, -104], [-6, -116], [14, -124], [9, -112], [4, -105], [-4, -126], [12, -133]];
const LIMP: Pair[] = [[2, -104], [1, -117], [17, -121], [21, -109], [24, -100], [28, -103], [31, -86]];

interface ThreadPose {
  /** -1 left to 1 right. */
  bend?: number;
  /** 0 springy, 1 flopped over his hair. */
  limp?: number;
  /** 0 normal, 1 standing on end. */
  perk?: number;
}

export function threadPath({ bend = 0, limp = 0, perk = 0 }: ThreadPose = {}): string {
  const live = 1 - limp;
  const p = THREAD.map(([x, y], i) => {
    // The higher up the thread, the more it moves. The root never does.
    const high = i === 0 ? 0 : clamp((-104 - y) / 29, 0.1, 1);
    const nx = mix(x, LIMP[i]![0], limp) + bend * live * 15 * high;
    const ny = mix(y, LIMP[i]![1], limp) + Math.abs(bend) * live * 5 * high - perk * 11 * high;
    return `${+nx.toFixed(1)},${+ny.toFixed(1)}`;
  });
  return `M${p[0]} C${p[1]} ${p[2]} ${p[3]} C${p[4]} ${p[5]} ${p[6]}`;
}

/** A two-part arm or leg from `a` toward `b`. `side` picks which way the joint bends. */
export function limb(a: Pair, b: Pair, upper: number, lower: number, side: 1 | -1): { joint: Pair; end: Pair } {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const d = clamp(Math.hypot(dx, dy), 4, upper + lower - 0.1);
  const angle = Math.atan2(dy, dx);
  const bend = Math.acos(clamp((upper * upper + d * d - lower * lower) / (2 * upper * d), -1, 1));
  return {
    joint: [a[0] + Math.cos(angle + side * bend) * upper, a[1] + Math.sin(angle + side * bend) * upper],
    end: [a[0] + Math.cos(angle) * d, a[1] + Math.sin(angle) * d],
  };
}

/** Seconds until the next blink. `roll` is a random number from 0 to 1. */
export const blinkDelay = (roll: number) => 2 + roll * 4;
