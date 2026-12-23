/** MZ, drawn. Ported from `reference/art-source/` (scene-buddy.html and start-scenes.js). */
import { useId, type ReactNode } from 'react';
import { Ink, INK } from '../art/ink';
import { FACES, type FaceName } from './moods';
import { limb, threadPath, type EyeSpec, type Pair } from './motion';
import { RIMS, type RimName } from './rims';

const SKIN = '#D88C45';
const SKIN_DARK = '#B5763A';
const HAIR = '#211848';
const CURL = '#4532A0';
const GOLD = '#FBB41A';
const JEANS = '#2F2560';
const PINK = '#EE2C6E';
const TEAR = '#A6E5FB';
const PUPIL = '#130C2E';
const MOUTH = '#4A1024';
const WHITE = '#FFFDF6';

export type Pose = 'bust' | 'sit' | 'stand';

/** Where his head goes in each pose, and the box to draw in. Sitting and standing share a box, so he keeps his size. */
export const POSES: Record<Pose, { head: number; scale: number; floor: number; box: string }> = {
  bust: { head: 0, scale: 1, floor: 122, box: '-112 -150 224 280' },
  sit: { head: -116, scale: 0.8, floor: 0, box: '-100 -302 200 322' },
  stand: { head: -178, scale: 0.8, floor: 0, box: '-100 -302 200 322' },
};

export const headTransform = (pose: Pose, tilt: number, x = 0, y = 0) => {
  const { head, scale } = POSES[pose];
  return `translate(${x.toFixed(2)} ${(head + y).toFixed(2)}) scale(${scale}) rotate(${tilt.toFixed(2)} 0 55)`;
};

/* ---------- face ---------- */

function Eye({ eye, side }: { eye: EyeSpec; side: -1 | 1 }) {
  const id = useId();
  const x = side * 21;
  const y = 5;
  const { rx, ry, dx, dy, pr, lid = 0, tilt = 0, low = 0, wet = 0 } = eye;
  const lidY = y - ry + lid * 2 * ry;
  return (
    <>
      <clipPath id={id}><ellipse cx={x} cy={y} rx={rx} ry={ry} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x - 20} y={-20} width={40} height={50} fill="#fff" />
        <g data-part="pupil" transform={`translate(${dx} ${dy})`}>
          <circle cx={x} cy={y} r={pr} fill={PUPIL} />
          <circle cx={x + pr * 0.35} cy={y - pr * 0.42} r={pr * 0.33} fill="#fff" />
          {wet > 0 && <circle cx={x - pr * 0.4} cy={y + pr * 0.35} r={pr * 0.24} fill="#fff" />}
        </g>
        {wet > 0 && <ellipse cx={x} cy={y + ry + 1} rx={rx} ry={wet} fill="#9BE1FA" opacity={0.9} />}
        {low > 0 && <rect x={x - 20} y={y + ry - low * 2 * ry} width={40} height={40} fill={SKIN_DARK} stroke={INK} strokeWidth={2.4} />}
        {lid > 0 && <rect x={x - 24} y={lidY - 40} width={48} height={40} fill={SKIN_DARK} stroke={INK} strokeWidth={3} transform={`rotate(${side * tilt} ${x} ${lidY})`} />}
      </g>
      <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={2.2} />
    </>
  );
}

const Drop = ({ x, y, z = 1 }: { x: number; y: number; z?: number }) => (
  <path transform={`translate(${x} ${y}) scale(${z})`} d="M0,-7 Q7,3 0,7 Q-7,3 0,-7Z" fill={TEAR} stroke="#4CA8D4" strokeWidth={1.6} />
);

/** Mouth, tears and sweat for each face. */
const DETAILS: Record<FaceName, ReactNode> = {
  zoned: <Ink d="M-5,37 Q0,34 6,37 Q4,42 0,42 Q-4,42 -5,37Z" fill={MOUTH} w={2.4} />,
  overwhelmed: (
    <>
      <Ink d="M-17,43 Q-17,25 0,24 Q17,25 17,43 Q11,39 5,42 Q0,39 -5,42 Q-11,39 -17,43Z" fill={MOUTH} />
      <Ink d="M-10,27.5 Q0,24 10,27.5 L8,31.5 L-8,31.5Z" fill="#fff" w={1.4} />
      <Drop x={-37} y={17} z={0.85} /><Drop x={37} y={20} z={0.85} />
    </>
  ),
  fine: <Ink d="M-15,31 Q0,44 15,31 M-18,29 L-14,33 M18,29 L14,33" w={3.2} />,
  guilty: <><Ink d="M-10,39 Q-3,33 4,37 L10,36" /><Ink d="M-3,43 L4,43" w={1.8} /></>,
  shutdown: <><Ink d="M-9,38 L9,38" /><Ink d="M-34,-18 L-34,-8 M-27,-20 L-27,-11 M27,-20 L27,-11 M34,-18 L34,-8" w={1.8} /></>,
  hurt: <><Ink d="M-9,40 Q0,30 9,40 Q0,36 -9,40Z" fill={MOUTH} w={2.8} /><Drop x={-33} y={25} z={0.9} /></>,
  hyperfocused: <><Ink d="M-13,33 Q0,40 14,31" /><Ink d="M3,37 Q4,48 11,45 Q15,41 12,33" fill="#F0708A" w={2.6} /></>,
  restless: (
    <>
      <Ink d="M-15,33 L15,33 L14,41 L-14,41Z" fill="#fff" w={2.8} />
      <Ink d="M-7,33 L-7,41 M0,33 L0,41 M7,33 L7,41" w={1.8} />
      <Drop x={44} y={-6} z={0.8} />
    </>
  ),
  understood: <><Ink d="M-11,32 Q0,42 11,32" w={3.2} /><Drop x={-34} y={24} z={0.7} /></>,
  hello: <><Ink d="M-15,28 Q0,33 15,28 Q13,45 0,45 Q-13,45 -15,28Z" fill={MOUTH} /><Ink d="M-12,30 Q0,34 12,30 L10,35 Q0,38 -10,35Z" fill="#fff" w={1.4} /></>,
  startled: <Ink d="M-5,36 Q0,31 5,36 Q6,44 0,44 Q-6,44 -5,36Z" fill={MOUTH} w={2.6} />,
};

export function Face({ name }: { name: FaceName }) {
  const { eyes, brow: [inner, outer, thick, arch], bags, flush } = FACES[name];
  return (
    <>
      <Ink d="M-1,13 Q7,18 1,22" w={2.6} />
      {name === 'shutdown' && <path d="M-46,-24 C-47,-6 -46,4 -43,14 Q0,2 43,14 C46,4 47,-6 46,-24Z" fill="#2B2466" opacity={0.34} />}
      {eyes ? (
        <>
          <g data-part="eyes"><Eye eye={eyes[0]} side={-1} /><Eye eye={eyes[1]} side={1} /></g>
          <g data-part="lids"><Ink d="M-33,6 Q-21,14 -9,6 M9,6 Q21,14 33,6" w={3.6} /></g>
        </>
      ) : <Ink d="M-33,-4 L-12,6 L-32,13 M33,-4 L12,6 L32,13" w={4.4} />}
      {[-1, 1].map((s) => (
        <path key={s} d={`M${s * 10},${inner} Q${s * 21},${(inner + outer) / 2 - arch} ${s * 33},${outer}`} fill="none" stroke={PUPIL} strokeWidth={thick} strokeLinecap="round" />
      ))}
      {bags && <Ink d="M-31,24 Q-22,29 -13,24 M13,24 Q22,29 31,24" w={1.8} />}
      {flush && [-31, 31].map((x) => <ellipse key={x} cx={x} cy={27} rx={12} ry={7} fill={PINK} opacity={flush} />)}
      {DETAILS[name]}
    </>
  );
}

/* ---------- head ---------- */

const PUFFS = [[-51, -22, 14], [-58, -38, 17], [-52, -60, 20], [-32, -79, 21], [-7, -88, 21], [19, -85, 21], [42, -70, 21], [57, -48, 19], [55, -27, 14], [-33, -40, 15], [-11, -44, 15], [11, -43, 16], [33, -39, 14]] as const;
const CURLS = [[-52, -60], [-32, -79], [-7, -88], [19, -85], [42, -70], [57, -46], [-59, -36], [-20, -58], [8, -62], [32, -50], [-38, -46]] as const;

/** One path per colour, so there is less to redraw while he moves. */
const puffs = (grow: number) => PUFFS.map(([x, y, r]) => `M${x - r - grow},${y}a${r + grow},${r + grow} 0 1 0 ${2 * (r + grow)},0a${r + grow},${r + grow} 0 1 0 ${-2 * (r + grow)},0`).join('');
const PUFF_EDGE = puffs(2);
const PUFF_FILL = puffs(0);

export function Head() {
  return (
    <>
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1)`}>
          <Ink d="M44,-4 Q62,-14 62,4 Q61,22 45,18Z" fill={SKIN} />
          <Ink d="M51,2 Q56,2 53,11" w={2} />
        </g>
      ))}
      <Ink d="M-47,-22 C-50,22 -34,53 0,54 C34,53 50,22 47,-22 C46,-56 -46,-56 -47,-22Z" fill={SKIN} />
      <g transform="translate(0 -5) scale(.95)">
        <path d={PUFF_EDGE} fill="#0F0A2A" />
        <path d={PUFF_FILL} fill={HAIR} />
        <ellipse cx={0} cy={-54} rx={50} ry={28} fill={HAIR} />
        {CURLS.map(([x, y], i) => (
          <path key={i} d={`M${x - 9},${y + 3} Q${x - 6},${y - 10} ${x + 5},${y - 7} Q${x + 11},${y - 1} ${x + 3},${y + 4}`} fill="none" stroke={CURL} strokeWidth={2.4} strokeLinecap="round" transform={`rotate(${((i * 37) % 60) - 30} ${x} ${y})`} />
        ))}
      </g>
    </>
  );
}

/* ---------- body ---------- */

const Sleeve = ({ d, w = 20, fill = GOLD }: { d: string; w?: number; fill?: string }) => (
  <>
    <Ink d={d} w={w + 6} />
    <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const Mirrored = ({ children }: { children: ReactNode }) => <>{children}<g transform="scale(-1 1)">{children}</g></>;

/** An open hand beside his ear, in head units. */
const Palm = () => (
  <>
    <Ink d="M60,44 Q70,52 84,40 L78,31 L56,37Z" fill={WHITE} w={2.6} />
    <Ink d="M57,38 Q46,20 45,0 Q44,-9 50,-8 L54,4 L53,-15 Q54,-22 60,-19 L64,0 L66,-15 Q70,-21 73,-14 L73,4 L77,-6 Q83,-9 83,-1 Q84,20 79,33 Q68,42 57,38Z" fill={SKIN} w={2.8} />
  </>
);

const Limb = ({ from, to, side, w, fill, reach }: { from: Pair; to: Pair; side: 1 | -1; w: number; fill: string; reach: Pair }) => {
  const { joint, end } = limb(from, to, reach[0], reach[1], side);
  const at = (p: Pair) => p.map((n) => +n.toFixed(1)).join(',');
  return <Sleeve d={`M${at(from)} L${at(joint)} L${at(end)}`} w={w} fill={fill} />;
};

const BustBody = () => (
  <>
    <Ink d="M-15,38 L15,38 L18,76 L-18,76Z" fill={SKIN_DARK} />
    <Ink d="M-22,64 C-54,68 -66,84 -72,116 L-73,122 L73,122 L72,116 C66,84 54,68 22,64 Q0,82 -22,64Z" fill={GOLD} />
    <Ink d="M-23,65 Q0,84 23,65" w={10} />
    <path d="M-23,65 Q0,84 23,65" fill="none" stroke="#fff" strokeWidth={5.4} strokeLinecap="round" />
  </>
);

const SitBody = () => (
  <>
    <Ink d="M-52,4 C-64,-30 -60,-78 -28,-90 L28,-90 C60,-78 64,-30 52,4Z" fill={GOLD} />
    <Mirrored>
      <Ink d="M5,0 L4,-56 Q8,-75 26,-74 Q43,-72 44,-54 L46,0Z" fill={JEANS} />
      <Ink d="M6,-13 L45,-13" w={2} />
      <Ink d="M4,9 L4,-6 Q18,-13 34,-8 Q54,-4 52,9Z" fill="#fff" />
      <Ink d="M20,-9 L23,-2 M29,-8 L31,-2" w={2} />
    </Mirrored>
  </>
);

/** Arms round his knees. */
const HugArms = () => (
  <>
    <Sleeve d="M-47,-68 Q-68,-34 -42,-32 L2,-30" />
    <Ink d="M2,-40 Q18,-42 20,-32 Q18,-21 2,-21Z" fill={SKIN} w={2.6} />
    <Sleeve d="M47,-68 Q68,-34 42,-40 L2,-44" />
    <Ink d="M2,-54 Q-15,-56 -17,-45 Q-15,-34 2,-35Z" fill={SKIN} w={2.6} />
  </>
);

const StandBody = () => (
  <>
    {([-1, 1] as const).map((s) => (
      <g key={s}>
        <Limb from={[s * 12, -66]} to={[s * 17, -10]} side={s === 1 ? -1 : 1} w={21} fill={JEANS} reach={[28.6, 28.6]} />
        <g transform={`translate(${s * 17} 0) scale(${s} 1)`}>
          <Ink d="M-10,2 L-10,-10 Q2,-15 10,-9 Q25,-6 23,2Z" fill="#fff" w={2.8} />
          <Ink d="M5,-10 L8,-4 M12,-8 L14,-3" w={1.8} />
        </g>
      </g>
    ))}
    <g transform="translate(0 -66)">
      <Ink d="M-29,8 C-37,-18 -38,-56 -20,-70 L20,-70 C38,-56 37,-18 29,8 Q0,15 -29,8Z" fill={GOLD} />
      <Ink d="M-29,1 Q0,8 29,1" w={2} />
    </g>
  </>
);

const DownArms = () => (
  <>
    {([-1, 1] as const).map((s) => (
      <g key={s}>
        <Limb from={[s * 27, -124]} to={[s * 40, -62]} side={s === 1 ? -1 : 1} w={17} fill={GOLD} reach={[36, 35]} />
        <circle cx={s * 40} cy={-62} r={9.5} fill={SKIN} stroke={INK} strokeWidth={2.8} />
      </g>
    ))}
  </>
);

const Neck = () => <Ink d="M-9,-146 L9,-146 L11,-128 L-11,-128Z" fill={SKIN_DARK} w={2.6} />;

/** Behind his head, and in front of it. */
export const BODIES: Record<Pose, Record<'calm' | 'ears', { back: ReactNode; front?: ReactNode }>> = {
  bust: {
    calm: { back: <BustBody /> },
    ears: { back: <BustBody />, front: <Mirrored><Sleeve d="M58,112 Q96,130 92,104 L72,42" w={27} /><Palm /></Mirrored> },
  },
  sit: {
    calm: { back: <><SitBody /><HugArms /></> },
    ears: { back: <SitBody />, front: <Mirrored><Sleeve d="M45,-64 Q90,-40 58,-82" /><g transform="translate(0 -116) scale(.8)"><Palm /></g></Mirrored> },
  },
  stand: {
    calm: { back: <><StandBody /><DownArms /><Neck /></> },
    ears: {
      back: <><StandBody /><Neck /></>,
      front: <Mirrored><Limb from={[27, -124]} to={[57, -146]} side={1} w={17} fill={GOLD} reach={[36, 35]} /><g transform="translate(0 -178) scale(.8)"><Palm /></g></Mirrored>,
    },
  },
};

/* ---------- all of him ---------- */

export interface FigureProps {
  face: FaceName;
  pose: Pose;
  /** Where everything starts. After that `Mz` moves the parts itself. */
  tilt: number;
  thread: string;
}

/** Every part that moves has a `data-part`. `Mz` finds them by that name. */
export function Figure({ face, pose, tilt, thread }: FigureProps) {
  const grain = useId();
  const arms = face === 'overwhelmed' ? 'ears' : 'calm';
  const { back, front } = BODIES[pose][arms];
  const bodyRim = RIMS[`${pose}-${arms}` as RimName];
  const head = headTransform(pose, tilt);

  const rim = (
    <>
      <path data-part="body" d={bodyRim} />
      <g data-part="head" transform={head}>
        <path d={RIMS.head} />
        <path data-part="thread" d={thread} fill="none" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );

  return (
    <g data-part="all">
      <pattern id={grain} width={120} height={120} patternUnits="userSpaceOnUse">
        <image href="/grain-clear.webp" width={120} height={120} />
      </pattern>
      {/* The shadow is flat see-through layers. A real blur would be redrawn on every frame. */}
      <g transform="translate(2.5 5)" fill="#2A1A10" stroke="#2A1A10" opacity={0.1} strokeWidth={5}>{rim}</g>
      <g transform="translate(2 4)" fill="#2A1A10" stroke="#2A1A10" opacity={0.2} strokeWidth={1}>{rim}</g>
      <g fill={WHITE} stroke={WHITE} strokeWidth={0}>{rim}</g>
      <g data-part="body" data-zone="body">
        {back}
        <path d={bodyRim} fill={`url(#${grain})`} />
      </g>
      <g data-part="head" data-zone="head" transform={head}>
        <Head />
        <g data-part="face"><Face name={face} /></g>
        <g data-zone="thread">
          <path data-part="thread" d={thread} fill="none" stroke="transparent" strokeWidth={34} pointerEvents="stroke" />
          <path data-part="thread" d={thread} fill="none" stroke={INK} strokeWidth={8.6} strokeLinecap="round" strokeLinejoin="round" />
          <path data-part="thread" d={thread} fill="none" stroke={PINK} strokeWidth={4.8} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d={RIMS.head} fill={`url(#${grain})`} pointerEvents="none" />
      </g>
      {front && <g data-part="body" data-zone="body">{front}</g>}
    </g>
  );
}

/** A still picture of him. No script needed. */
export function MzStill({ face, pose = 'bust', tilt = 0, label, className = '' }: { face: FaceName; pose?: Pose; tilt?: number; label?: string; className?: string }) {
  return (
    <svg className={`mz ${className}`} viewBox={POSES[pose].box} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <Figure face={face} pose={pose} tilt={tilt} thread={threadPath({ limp: face === 'shutdown' ? 1 : 0 })} />
    </svg>
  );
}
