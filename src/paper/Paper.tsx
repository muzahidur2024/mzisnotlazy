import type { CSSProperties, ReactNode } from 'react';
import { random, seedFrom, tearPolygon, type Shape } from './tear';
import { TONES, type Tone } from './tones';

const RIM = { chip: 5, card: 7, sheet: 8 } as const;

interface PaperProps {
  children?: ReactNode;
  tone?: Tone;
  shape?: Shape;
  /** Keeps the same tear every time. Use any text, such as the label. */
  seed: string;
  /** Degrees. Left out, small pieces get a slight tilt of their own. */
  tilt?: number;
  as?: 'span' | 'div' | 'li' | 'section' | 'article';
  className?: string;
}

/** The three stacked layers of a torn piece: shadow, white torn rim, coloured face. */
function layers(seedText: string, shape: Shape) {
  const seed = seedFrom(seedText);
  const rim = RIM[shape];
  return (
    <span className="paper__back" aria-hidden="true">
      <span className="paper__rim" style={{ clipPath: tearPolygon({ seed, shape, depth: rim * 0.8 }) }} />
      <span className="paper__face" style={{ clipPath: tearPolygon({ seed: seed + 1, shape, inset: rim, depth: rim * 0.55 }) }} />
    </span>
  );
}

function look(tone: Tone, seedText: string, shape: Shape, tilt?: number): CSSProperties {
  const own = shape === 'chip' ? (random(seedFrom(seedText))() - 0.5) * 4 : 0;
  return {
    '--paper': TONES[tone].paper,
    '--on-paper': TONES[tone].text,
    '--tilt': `${(tilt ?? own).toFixed(2)}deg`,
  } as CSSProperties;
}

export function Paper({ children, tone = 'cream', shape = 'card', seed, tilt, as: Tag = 'div', className = '' }: PaperProps) {
  return (
    <Tag className={`paper paper--${shape} ${className}`} style={look(tone, seed, shape, tilt)}>
      {layers(seed, shape)}
      <span className="paper__content">{children}</span>
    </Tag>
  );
}

interface PaperButtonProps {
  children: ReactNode;
  tone?: Tone;
  seed: string;
  tilt?: number;
  href?: string;
  type?: 'button' | 'submit';
  onClick?: () => void;
  disabled?: boolean;
  pressed?: boolean;
  id?: string;
  /** A link into another place: that place unfolds from this button, in its own paper. */
  opens?: Tone;
}

/** A torn chip you can press. A link when it has `href`, otherwise a button. */
export function PaperButton({ children, tone = 'gold', seed, tilt, href, type = 'button', onClick, disabled, pressed, id, opens }: PaperButtonProps) {
  const shared = { id, className: 'paper paper--chip paper-button', style: look(tone, seed, 'chip', tilt) };
  const inside = (
    <>
      {layers(seed, 'chip')}
      <span className="paper__content">{children}</span>
    </>
  );
  return href ? (
    <a {...shared} href={href} data-open={opens && TONES[opens].paper}>{inside}</a>
  ) : (
    <button {...shared} type={type} onClick={onClick} disabled={disabled} aria-pressed={pressed}>{inside}</button>
  );
}
