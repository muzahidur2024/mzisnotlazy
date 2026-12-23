export type TimeOfDay = 'day' | 'evening' | 'night';

/** What the light is like in his room. Also runs as text in the page head, so it must not use anything outside itself. */
export function timeOfDay(hour: number): TimeOfDay {
  return hour >= 6 && hour < 17 ? 'day' : hour >= 17 && hour < 20 ? 'evening' : 'night';
}
