import type { FaceName, Mood } from './moods';

/** The parts of him you can tap. Keyboard taps go round them in this order. */
export const ZONES = ['body', 'head', 'thread'] as const;
export type Zone = (typeof ZONES)[number];

/** `stir` is the smallest one: the thread lifts, then gives up. */
export type Move = 'hop' | 'boing' | 'shake' | 'stir';

export interface Reaction { face: FaceName; line: string; move: Move }

const LINES: Record<Mood, [string, string, ...string[]]> = {
  zoned: ['Hm? Sorry. I was somewhere.', 'I heard you. I just heard you late.'],
  overwhelmed: ['Too loud. One thing at a time, please.', 'Everything is first on the list.'],
  fine: ['I’m fine.', 'Really. Ask me a third time.', 'Okay. A bit not fine.'],
  guilty: ['I was going to do it. I really was.', 'It’s been open in a tab since Tuesday.'],
  shutdown: ['Not right now. You can stay, though.', 'Still here. Just quiet.'],
  hurt: ['It was a small thing. It didn’t land small.', 'Thanks for checking.'],
  hyperfocused: ['One sec.', 'Wait, it’s dark outside?'],
  restless: ['I’m listening. My leg isn’t.', 'Can we walk and talk?'],
  understood: ['Oh. You do that too?', 'Hi. Stay as long as you like.'],
};

const THREAD_LINES: [string, string, string] = [
  'Hey. That’s my attention.',
  'It goes where it likes. I just follow.',
  'Careful, it was nearly pointing at something.',
];

const FACE_FOR: Record<Mood, FaceName> = {
  zoned: 'startled',
  overwhelmed: 'overwhelmed',
  fine: 'fine',
  guilty: 'guilty',
  shutdown: 'shutdown',
  hurt: 'understood',
  hyperfocused: 'startled',
  restless: 'hello',
  understood: 'hello',
};

/** What he does when tapped. `count` is how many times he has been tapped in this mood. */
export function reactionFor(mood: Mood, zone: Zone, count: number): Reaction {
  const say = (lines: readonly string[]) => lines[count % lines.length]!;
  if (mood === 'shutdown') return { face: 'shutdown', line: say(LINES.shutdown), move: 'stir' };
  if (mood === 'overwhelmed') return { face: 'overwhelmed', line: say(LINES.overwhelmed), move: 'shake' };
  if (zone === 'thread') return { face: 'startled', line: say(THREAD_LINES), move: 'boing' };
  return { face: FACE_FOR[mood], line: say(LINES[mood]), move: zone === 'head' ? 'boing' : 'hop' };
}
