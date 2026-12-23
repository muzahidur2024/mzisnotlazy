/** Small paper sounds, made on the spot. Off until someone turns them on. */
export type Sound = 'rip' | 'pop' | 'squeak';

let audio: AudioContext | undefined;

export const isSoundOn = () => 'sound' in document.documentElement.dataset;

export function setSound(on: boolean) {
  document.documentElement.toggleAttribute('data-sound', on);
  try { localStorage.setItem('sound', on ? '1' : '0'); } catch { /* private window: it just won't be remembered */ }
}

export function play(sound: Sound) {
  if (!isSoundOn()) return;
  try {
    audio ??= new AudioContext();
    void audio.resume();
    const now = audio.currentTime;
    const loud = audio.createGain();
    loud.connect(audio.destination);
    if (sound === 'rip') {
      // Crackly noise, getting brighter: paper tearing.
      const length = 0.34;
      const noise = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (Math.random() < 0.3 ? 1 : 0.25);
      const source = audio.createBufferSource();
      source.buffer = noise;
      const tone = audio.createBiquadFilter();
      tone.type = 'bandpass';
      tone.Q.value = 0.7;
      tone.frequency.setValueAtTime(1400, now);
      tone.frequency.linearRampToValueAtTime(3600, now + length);
      loud.gain.setValueAtTime(0.0001, now);
      loud.gain.exponentialRampToValueAtTime(0.16, now + 0.04);
      loud.gain.exponentialRampToValueAtTime(0.0001, now + length);
      source.connect(tone).connect(loud);
      source.start();
    } else {
      const [from, to, length] = sound === 'pop' ? [320, 620, 0.12] : [520, 300, 0.22];
      const voice = audio.createOscillator();
      voice.type = 'triangle';
      voice.frequency.setValueAtTime(from, now);
      voice.frequency.exponentialRampToValueAtTime(to, now + length);
      loud.gain.setValueAtTime(0.12, now);
      loud.gain.exponentialRampToValueAtTime(0.0001, now + length);
      voice.connect(loud);
      voice.start();
      voice.stop(now + length);
    }
  } catch { /* no sound on this device */ }
}
