import type { ReactNode } from 'react';

interface StickerProps {
  /** SVG shapes with ink outlines. Drawn twice: once as the white rim, once as itself. */
  children: ReactNode;
  viewBox: string;
  /** What it shows, for screen readers. Leave out if it is only decoration. */
  label?: string;
  rim?: number;
  tilt?: number;
  className?: string;
}

/** Ink-outlined art with a white cut-out edge and a soft shadow. */
export function Sticker({ children, viewBox, label, rim = 13, tilt = 0, className = '' }: StickerProps) {
  return (
    <svg
      className={`sticker ${className}`}
      viewBox={viewBox}
      style={{ rotate: `${tilt}deg` }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <g className="sticker__rim" style={{ strokeWidth: rim }}>{children}</g>
      <g>{children}</g>
    </svg>
  );
}
