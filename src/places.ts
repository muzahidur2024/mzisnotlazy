import type { Tone } from './paper/tones';

export type PlaceId = 'tips' | 'test' | 'toys' | 'street' | 'help' | 'episodes' | 'calm';

interface Place {
  /** One word for the bottom menu. */
  menu: string;
  /** The label on the object in his room. */
  label: string;
  title: string;
  tone: Tone;
  /** What it will be, for search engines and link previews. */
  description: string;
  /** Why it isn't there yet, in his room's own voice. */
  note: string;
  /** What will be there. */
  soon: string;
}

/** Everywhere his room leads. */
export const PLACES: Record<PlaceId, Place> = {
  tips: {
    menu: 'Tips', label: 'Notepads', title: 'The notepads', tone: 'gold',
    description: 'Forty printable notepads for everyday ADHD problems.',
    note: 'He bought 40 new notepads. He wrote his name in one.',
    soon: 'One notepad for each everyday problem. Why it happens, three tricks, and a page to print and fill in.',
  },
  test: {
    menu: 'Test', label: 'The test', title: 'The test', tone: 'purple',
    description: 'A short adult ADHD screener, one question at a time.',
    note: 'He’s read question one four times now.',
    soon: 'Six short questions, one per card. It can’t tell you what you have. It can tell you if it’s worth getting checked.',
  },
  toys: {
    menu: 'Toys', label: 'Trick toys', title: 'The trick toys', tone: 'pink',
    description: 'Small tools for starting, choosing and emptying your head.',
    note: 'He was only going to tidy the toy box. That was at noon.',
    soon: 'A five-minute start with MZ beside you, a wall for loud thoughts, a wheel that picks dinner, and a to-do list you get to crumple.',
  },
  street: {
    menu: 'Street', label: 'The street', title: 'The street', tone: 'aqua',
    description: 'Where everyone else with a room like this lives.',
    note: 'The houses are cut out. The glue is still drying.',
    soon: 'A small paper house for everyone. Put up a thought, answer one, or just see whose window is lit.',
  },
  help: {
    menu: 'Help', label: 'Get help', title: 'Get help', tone: 'cream',
    description: 'How to talk to a doctor, and who to call when it is too much.',
    note: 'This page is still short. The important bit is already here.',
    soon: 'How to talk to a doctor about this, what to bring, and more numbers to call.',
  },
  episodes: {
    menu: 'Episodes', label: 'Episodes', title: 'The episodes', tone: 'night',
    description: 'The MZ videos, each with its own notepad.',
    note: 'The TV works. The remote is somewhere safe. So safe.',
    soon: 'All of MZ’s videos, each one next to the notepad that goes with it.',
  },
  calm: {
    menu: 'Calm corner', label: 'Calm corner', title: 'The calm corner', tone: 'aqua',
    description: 'Slow breathing, soft rain and nothing to do.',
    note: 'He lay down to test it. He’s still testing it.',
    soon: 'Slow breathing with MZ, soft rain, and nothing you have to do.',
  },
};

/** Always at the bottom of every page, in this order. */
export const MENU: PlaceId[] = ['tips', 'test', 'toys', 'street', 'help'];
/** Under "More" in the same menu. */
export const MORE: PlaceId[] = ['episodes', 'calm'];
