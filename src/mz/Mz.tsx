import gsap from 'gsap';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { isCalm, onCalmChange } from '../lib/calm';
import { blinkDelay, gazeToward, pupilAt, threadPath, type Point } from './motion';
import { Figure, headTransform, POSES, type Pose } from './MzArt';
import { FACES, MOODS, type FaceName, type Mood } from './moods';
import { reactionFor, ZONES, type Move, type Reaction, type Zone } from './reactions';
import './mz.css';

interface MzProps {
  mood: Mood;
  pose?: Pose;
  /** Told what he says when tapped. Show it in text: he has no voice. */
  onReact?: (reaction: Reaction) => void;
  className?: string;
}

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;
const DARTS: Point[] = [{ x: 0, y: 0 }, { x: 0.9, y: -0.3 }, { x: -0.4, y: -0.7 }, { x: 0.8, y: 0.5 }, { x: -0.8, y: 0.1 }];
/** How long he remembers where you were pointing. */
const FORGETS_AFTER = 3500;
const REACTS_FOR = 1900;

const still = (mood: Mood) => ({ x: 0, y: 0, tilt: MOODS[mood].tilt, limp: MOODS[mood].limp ?? 0, perk: 0, kick: 0, hop: 0, squash: 0, dip: 0, shake: MOODS[mood].shake ?? 0 });

/**
 * MZ, alive. He breathes, blinks, and his eyes and thread follow the pointer,
 * a finger, or keyboard focus. In Calm mode he holds still but keeps his moods.
 */
export function Mz({ mood, pose = 'sit', onReact, className = '' }: MzProps) {
  const svg = useRef<SVGSVGElement>(null);
  const [first] = useState(mood);
  const [shown, setShown] = useState<Mood>(mood);
  const [reacting, setReacting] = useState<FaceName | null>(null);
  const face = reacting ?? shown;

  // Everything that moves lives here, not in React: this changes on every frame.
  const now = useRef(still(first));
  const live = useRef({ mood, pose, face, calm: true, awake: false, taps: 0, parts: {} as Record<string, SVGElement[]>, draw: (_time: number) => {} });
  const reactTimer = useRef<gsap.core.Tween>(undefined);
  Object.assign(live.current, { pose, face });

  // After React draws a new face or pose, find its parts and put them in place before anyone sees.
  useBrowserLayoutEffect(() => {
    const parts: Record<string, SVGElement[]> = {};
    svg.current!.querySelectorAll<SVGElement>('[data-part]').forEach((el) => (parts[el.dataset.part!] ??= []).push(el));
    live.current.parts = parts;
    live.current.draw(gsap.ticker.time);
  }, [face, pose]);

  useBrowserLayoutEffect(() => {
    const me = live.current;
    const s = now.current;
    const target = { at: null as Point | null, when: 0 };
    let nextBlink = gsap.ticker.time + 1.5;

    me.draw = (time) => {
      const { parts, calm } = me;
      const spec = MOODS[me.mood];
      const { floor, scale } = POSES[me.pose];
      const neck = POSES[me.pose].head + 55 * scale;
      const breath = calm ? 0 : Math.sin((time / spec.breath) * Math.PI * 2) * 0.011;
      // Shaking steps at 12 a second, like the videos.
      const step = Math.floor(time * 12);
      const shake = calm ? 0 : s.shake * (step % 2 ? 1 : -1);
      const tall = 1 + breath - s.squash;
      const set = (part: string, value: string) => parts[part]?.forEach((el) => el.setAttribute('transform', value));

      set('all', `translate(${shake.toFixed(2)} ${(-s.hop).toFixed(2)})`);
      set('body', `translate(0 ${(floor * (1 - tall)).toFixed(3)}) scale(${(1 + s.squash * 0.6).toFixed(4)} ${tall.toFixed(4)})`);
      set('head', headTransform(me.pose, s.tilt + s.x * 3 * spec.follow, s.x * 1.5 * spec.follow, (floor - neck) * (1 - tall) + s.dip));
      set('face', `translate(${(s.x * 3.5 * spec.follow).toFixed(2)} ${(s.y * 2 * spec.follow).toFixed(2)})`);
      const thread = threadPath({ bend: s.x * spec.thread + s.kick, limp: s.limp, perk: s.perk });
      parts.thread?.forEach((el) => el.setAttribute('d', thread));
      FACES[me.face].eyes?.forEach((eye, i) => {
        const p = pupilAt(eye, s, me.face === me.mood ? spec.follow : 0.6);
        parts.pupil?.[i]?.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
      });
    };

    const blink = (seconds: number) => {
      svg.current?.setAttribute('data-blink', '');
      gsap.delayedCall(seconds, () => svg.current?.removeAttribute('data-blink'));
    };

    const frame = (time: number, delta: number) => {
      const spec = MOODS[me.mood];
      if (target.at && performance.now() - target.when > FORGETS_AFTER) target.at = null;
      let look: Point = { x: 0, y: 0 };
      if (target.at) {
        // Reading the box here is cheap: nothing has changed the page since the last frame.
        const box = svg.current!.getBoundingClientRect();
        const [, top, wide, high] = POSES[me.pose].box.split(' ').map(Number) as [number, number, number, number];
        const middle = { x: box.left + box.width / 2, y: box.top + ((POSES[me.pose].head - top) / high) * box.height };
        look = gazeToward(middle, target.at, Math.max(140, (box.width / wide) * 170));
      } else if (spec.darts) look = DARTS[Math.floor(time / 1.3) % DARTS.length]!;
      const ease = 1 - Math.exp(-delta / 90);
      s.x += (look.x - s.x) * ease;
      s.y += (look.y - s.y) * ease;
      if (time > nextBlink) {
        blink(me.mood === 'zoned' ? 0.26 : 0.13);
        nextBlink = time + blinkDelay(Math.random());
      }
      me.draw(time);
    };

    const point = (x: number, y: number) => { target.at = { x, y }; target.when = performance.now(); };
    const onPointer = (e: PointerEvent) => point(e.clientX, e.clientY);
    // Once a finger starts scrolling the page, only touch events keep coming.
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) point(t.clientX, t.clientY); };
    const onFocus = (e: FocusEvent) => {
      const el = e.target as Element;
      if (!el.matches?.(':focus-visible') || el.contains(svg.current)) return;
      const b = el.getBoundingClientRect();
      point(b.left + b.width / 2, b.top + b.height / 2);
    };

    let seen = true;
    const listen = (on: boolean) => {
      if (on === me.awake) return;
      me.awake = on;
      const change = on ? 'addEventListener' : 'removeEventListener';
      window[change]('pointermove', onPointer as EventListener, { passive: true });
      window[change]('pointerdown', onPointer as EventListener, { passive: true });
      window[change]('touchmove', onTouch as EventListener, { passive: true });
      document[change]('focusin', onFocus as EventListener);
      if (on) gsap.ticker.add(frame); else gsap.ticker.remove(frame);
    };
    const settle = (calm: boolean) => {
      me.calm = calm;
      if (calm) {
        gsap.killTweensOf(s);
        Object.assign(s, still(me.mood));
        target.at = null;
        svg.current?.removeAttribute('data-blink');
      }
      listen(!calm && seen);
      me.draw(gsap.ticker.time);
    };

    settle(isCalm());
    const stopCalm = onCalmChange(settle);
    // He rests when he is scrolled out of sight.
    const watch = new IntersectionObserver(([entry]) => { seen = entry!.isIntersecting; listen(!me.calm && seen); });
    watch.observe(svg.current!);
    return () => {
      stopCalm();
      watch.disconnect();
      listen(false);
      gsap.killTweensOf(s);
      reactTimer.current?.kill();
    };
  }, []);

  // A new mood arrives behind a blink.
  useEffect(() => {
    const me = live.current;
    if (me.mood === mood) return;
    me.mood = mood;
    me.taps = 0;
    reactTimer.current?.kill();
    const s = now.current;
    const swap = () => { setShown(mood); setReacting(null); };
    gsap.killTweensOf(s);
    if (me.calm) {
      Object.assign(s, still(mood));
      swap();
      me.draw(gsap.ticker.time);
      return;
    }
    const { tilt, limp, shake } = still(mood);
    const node = svg.current!;
    node.setAttribute('data-blink', '');
    Object.assign(s, { hop: 0, squash: 0, kick: 0, perk: 0 });
    const change = gsap.timeline({ onComplete: () => node.removeAttribute('data-blink') })
      .to(s, { dip: 5, duration: 0.09, ease: 'power1.in' })
      .call(swap)
      .to(s, { dip: 0, duration: 0.45, ease: 'back.out(3)' }, 0.12)
      .to(s, { tilt, shake, duration: 0.4, ease: 'power2.out' }, 0.09)
      .to(s, { limp, duration: limp ? 0.9 : 0.35, ease: limp ? 'bounce.out' : 'back.out(2)' }, 0.12)
      .call(() => node.removeAttribute('data-blink'), undefined, 0.2);
    return () => {
      // Picked another mood mid-change: finish cleanly, so he never gets stuck with his eyes shut.
      if (change.isActive()) { change.kill(); node.removeAttribute('data-blink'); }
    };
  }, [mood]);

  const move = (kind: Move) => {
    const s = now.current;
    const limp = MOODS[live.current.mood].limp ?? 0;
    const shake = MOODS[live.current.mood].shake ?? 0;
    gsap.killTweensOf(s, 'hop,squash,perk,kick,limp,shake');
    Object.assign(s, { limp, shake });
    const go = gsap.timeline();
    if (kind === 'hop') {
      go.to(s, { squash: 0.06, duration: 0.08 })
        .to(s, { hop: 16, squash: -0.03, perk: 1, duration: 0.16, ease: 'power2.out' })
        .to(s, { hop: 0, duration: 0.16, ease: 'power2.in' })
        .to(s, { squash: 0.05, duration: 0.05 })
        .to(s, { squash: 0, perk: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    } else if (kind === 'boing') {
      go.to(s, { perk: 1, kick: 0.9, duration: 0.09 })
        .to(s, { kick: 0, duration: 1.3, ease: 'elastic.out(1.2, 0.16)' })
        .to(s, { perk: 0, duration: 0.5, ease: 'power2.out' }, 0.5);
    } else if (kind === 'shake') {
      go.to(s, { shake: shake + 1.6, squash: 0.03, duration: 0.05 }).to(s, { shake, squash: 0, duration: 1 }, 0.5);
    } else {
      go.to(s, { limp: 0.6, duration: 0.7, ease: 'power1.out' }).to(s, { limp, duration: 0.8, ease: 'bounce.out' }, 1);
    }
  };

  const tap = (zone: Zone | null) => {
    const me = live.current;
    const reaction = reactionFor(me.mood, zone ?? ZONES[me.taps % ZONES.length]!, me.taps);
    me.taps += 1;
    onReact?.(reaction);
    setReacting(reaction.face);
    reactTimer.current?.kill();
    reactTimer.current = gsap.delayedCall(REACTS_FOR / 1000, () => setReacting(null));
    if (!me.calm) move(reaction.move);
  };

  return (
    <button
      type="button"
      className={`mz-live ${className}`}
      aria-label={`Poke MZ. He looks ${MOODS[mood].looks}.`}
      onClick={(e) => tap(((e.target as Element).closest('[data-zone]') as SVGElement | null)?.dataset.zone as Zone ?? null)}
    >
      <svg ref={svg} className="mz" viewBox={POSES[pose].box} aria-hidden="true" focusable="false" data-face={face}>
        <Figure face={face} pose={pose} tilt={MOODS[first].tilt} thread={threadPath({ limp: MOODS[first].limp })} />
      </svg>
    </button>
  );
}
