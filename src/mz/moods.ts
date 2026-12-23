import type { EyeSpec } from './motion';
import type { Tone } from '../paper/tones';

/** The nine moods of the emotion sheet, in its order. */
export const MOOD_LIST = [
  'zoned', 'overwhelmed', 'fine', 'guilty', 'shutdown', 'hurt', 'hyperfocused', 'restless', 'understood',
] as const;
export type Mood = (typeof MOOD_LIST)[number];

/** Two more faces, only used for a moment when he is tapped. */
export type FaceName = Mood | 'hello' | 'startled';

interface MoodSpec {
  label: string;
  /** Finishes the sentence "MZ looks ...", for screen readers. */
  looks: string;
  tone: Tone;
  /** Head tilt in degrees. */
  tilt: number;
  /** How much his eyes follow you, 0 to 1. */
  follow: number;
  /** How much the thread bends toward you, 0 to 1. */
  thread: number;
  limp?: number;
  /** Breaths, in seconds each. */
  breath: number;
  /** Small shaking, in drawing units. */
  shake?: number;
  /** Eyes wander off when nothing is happening. */
  darts?: boolean;
}

export const MOODS: Record<Mood, MoodSpec> = {
  zoned: { label: 'Zoned out', looks: 'zoned out', tone: 'purple', tilt: 4, follow: 0.35, thread: 0.7, breath: 4.6 },
  overwhelmed: { label: 'Overwhelmed', looks: 'overwhelmed', tone: 'pink', tilt: 0, follow: 0, thread: 0.4, breath: 1.7, shake: 0.7 },
  fine: { label: '“I’m fine”', looks: 'like he is saying he’s fine', tone: 'aqua', tilt: -3, follow: 0.7, thread: 0.7, breath: 3.4 },
  guilty: { label: 'Guilty', looks: 'guilty', tone: 'purple', tilt: -8, follow: 0.45, thread: 0.5, breath: 3.8 },
  shutdown: { label: 'Shut down', looks: 'shut down', tone: 'night', tilt: 0, follow: 0, thread: 0, limp: 1, breath: 5.4 },
  hurt: { label: 'Hurt', looks: 'hurt', tone: 'aqua', tilt: 3, follow: 0.8, thread: 0.5, breath: 3 },
  hyperfocused: { label: 'Hyperfocused', looks: 'hyperfocused', tone: 'gold', tilt: 0, follow: 0.8, thread: 1, breath: 4.2 },
  restless: { label: 'Restless', looks: 'restless', tone: 'pink', tilt: -4, follow: 1, thread: 1, breath: 2.2, darts: true },
  understood: { label: 'Understood', looks: 'understood', tone: 'purple', tilt: 4, follow: 1, thread: 1, breath: 3.8 },
};

interface FaceSpec {
  /** Left and right eye. Null when they are squeezed shut. */
  eyes: [EyeSpec, EyeSpec] | null;
  /** Inner height, outer height, thickness, arch. */
  brow: [number, number, number, number];
  bags?: boolean;
  /** Pink cheeks, 0 to 1. */
  flush?: number;
}

const both = (e: Partial<EyeSpec>): [EyeSpec, EyeSpec] => [one(e), one(e)];
const one = (e: Partial<EyeSpec>): EyeSpec => ({ rx: 13, ry: 14.5, dx: 0, dy: 0, pr: 7.4, ...e });

/** Eye and brow numbers from `face()` in `reference/art-source/scene-buddy.html`. */
export const FACES: Record<FaceName, FaceSpec> = {
  zoned: { eyes: [one({ lid: 0.36, dx: -1.5, dy: 2, pr: 6 }), one({ lid: 0.36, dx: 2.5, dy: 2, pr: 6 })], brow: [-15, -13, 5, 1], bags: true },
  overwhelmed: { eyes: null, brow: [-25, -9, 6.2, 0], flush: 0.5 },
  fine: { eyes: both({ lid: 0.2, tilt: 10, low: 0.14, wet: 4 }), brow: [-24, -12, 5.6, 2], bags: true },
  guilty: { eyes: both({ lid: 0.34, tilt: 12, dx: -5, dy: 5 }), brow: [-23, -11, 5.4, 1], bags: true },
  shutdown: { eyes: both({ lid: 0.5, dy: 3, pr: 5 }), brow: [-13, -13, 5, 0], bags: true },
  hurt: { eyes: both({ rx: 14, ry: 16, pr: 9, dy: 1, wet: 7 }), brow: [-27, -14, 5.4, 1], flush: 0.35 },
  hyperfocused: { eyes: both({ rx: 14.5, ry: 16, pr: 10.5 }), brow: [-18, -20, 5.6, 3] },
  restless: { eyes: [one({ rx: 14, ry: 16, dx: -5, dy: -3, pr: 5.6 }), one({ rx: 12.5, ry: 13, dx: -4.5, dy: -2, pr: 5.6 })], brow: [-24, -18, 5.4, 2], bags: true },
  understood: { eyes: both({ lid: 0.1, tilt: 8, low: 0.1, wet: 4 }), brow: [-24, -15, 5.2, 3], flush: 0.3 },
  hello: { eyes: both({ ry: 15.5, wet: 3 }), brow: [-23, -17, 5.4, 3] },
  startled: { eyes: both({ rx: 15, ry: 17.5, pr: 4.6 }), brow: [-29, -21, 5.6, 3] },
};
