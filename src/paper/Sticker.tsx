import { useId, type ReactNode } from 'react';

interface StickerProps {
  /** SVG shapes with ink outlines. Drawn twice: once as the white rim, once as itself. */
  children: ReactNode;
  viewBox: string;
  /** What it shows, for screen readers. Leave out if it is only decoration. */
  label?: string;
  rim?: number;
  /** A torn edge baked by scripts/bake-rims.mjs. Used instead of `rim`, and adds paper grain. */
  edge?: string;
  tilt?: number;
  className?: string;
}

/** Ink-outlined art with a white cut-out edge and a soft shadow. */
export function Sticker({ children, viewBox, label, rim = 13, edge, tilt = 0, className = '' }: StickerProps) {
  const grain = useId();
  return (
    <svg
      className={`sticker ${edge ? 'sticker--torn' : ''} ${className}`}
      viewBox={viewBox}
      style={{ rotate: `${tilt}deg` }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {edge ? (
        <>
          {/* Flat see-through layers instead of a blur, which is slow to redraw when the paper moves. */}
          <g fill="#2A1A10" stroke="#2A1A10" strokeLinejoin="round">
            <path d={edge} transform="translate(2.5 5)" opacity={0.1} strokeWidth={5} />
            <path d={edge} transform="translate(2 4)" opacity={0.2} strokeWidth={1} />
          </g>
          <path d={edge} fill="#FFFDF6" />
        </>
      ) : <g className="sticker__rim" style={{ strokeWidth: rim }}>{children}</g>}
      <g>{children}</g>
      {edge && (
        <>
          <pattern id={grain} width={120} height={120} patternUnits="userSpaceOnUse"><image href="/grain-clear.webp" width={120} height={120} /></pattern>
          <path d={edge} fill={`url(#${grain})`} />
        </>
      )}
    </svg>
  );
}
