export const INK = '#1B1340';

/** An ink-outlined path: the basic mark of every drawing. */
export const Ink = ({ d, fill = 'none', w = 3 }: { d: string; fill?: string; w?: number }) => (
  <path d={d} fill={fill} stroke={INK} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

/** Round cartoon eyes. `look` moves the pupils, in drawing units. */
export const Eyes = ({ gap, y, r, look = [0, 0] }: { gap: number; y: number; r: number; look?: [number, number] }) => (
  <>
    {[-gap, gap].map((x) => (
      <g key={x}>
        <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} strokeWidth={2.6} />
        <circle cx={x + look[0]} cy={y + look[1]} r={r * 0.5} fill={INK} />
      </g>
    ))}
  </>
);
