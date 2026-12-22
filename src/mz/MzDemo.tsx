import { useEffect, useState } from 'react';
import { isCalm, onCalmChange, setCalm } from '../lib/calm';
import { Paper, PaperButton } from '../paper/Paper';
import { MOOD_LIST, MOODS, type Mood } from './moods';
import { Mz } from './Mz';

/** Try every mood on the live MZ. Only used on the kit pages. */
export function MzDemo() {
  const [mood, setMood] = useState<Mood>('understood');
  const [pose, setPose] = useState<'sit' | 'stand'>('sit');
  const [says, setSays] = useState('Poke me. Or don’t. I’ll be here.');
  const [calm, showCalm] = useState(false);
  useEffect(() => { showCalm(isCalm()); return onCalmChange(showCalm); }, []);

  return (
    <div className="mz-demo">
      <Paper seed="mz stage" tone={MOODS[mood].tone} className="mz-demo__stage">
        <div className="mz-demo__mz"><Mz mood={mood} pose={pose} onReact={(r) => setSays(r.line)} /></div>
      </Paper>
      <div className="mz-demo__says" role="status">
        <Paper as="span" shape="chip" seed="he says" tone="cream" tilt={-1}>{says}</Paper>
      </div>
      <div className="mz-demo__row" role="group" aria-label="His mood">
        {MOOD_LIST.map((m) => (
          <PaperButton key={m} seed={`mood ${m}`} tone={m === mood ? 'gold' : 'white'} pressed={m === mood} onClick={() => setMood(m)}>{MOODS[m].label}</PaperButton>
        ))}
      </div>
      <div className="mz-demo__row">
        <PaperButton seed="pose" tone="purple" onClick={() => setPose(pose === 'sit' ? 'stand' : 'sit')}>{pose === 'sit' ? 'Stand up' : 'Sit down'}</PaperButton>
        <PaperButton seed="calm mz" tone="aqua" pressed={calm} onClick={() => setCalm(!calm)}>{`Calm mode: ${calm ? 'on' : 'off'}`}</PaperButton>
      </div>
    </div>
  );
}
