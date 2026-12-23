import { useEffect, useState } from 'react';
import { play } from '../lib/sound';
import type { TimeOfDay } from '../lib/daytime';
import { Mz } from '../mz/Mz';
import type { Mood } from '../mz/moods';
import { Paper } from '../paper/Paper';

const FEELS: Record<TimeOfDay, Mood> = { day: 'understood', evening: 'restless', night: 'zoned' };

/** MZ in the middle of his room, and what he says. */
export function RoomMz() {
  const [mood, setMood] = useState<Mood>('understood');
  const [says, setSays] = useState('What’s up?');
  useEffect(() => { setMood(FEELS[document.documentElement.dataset.time as TimeOfDay] ?? 'understood'); }, []);
  return (
    <>
      <div className="room-mz__says" role="status"><Paper as="span" shape="chip" seed="mz says" tone="white" tilt={-1.5}>{says}</Paper></div>
      <Mz mood={mood} onReact={(r) => { setSays(r.line); play('pop'); }} />
    </>
  );
}
