/** Everything in MZ's bedroom, as paper stickers. Ported from `reference/art-source/` (mom-scenes, start-scenes, room-scenes). */
import type { ReactNode } from 'react';
import { Bulb, Mess, MESS_BOX } from '../art/creatures';
import { Eyes, Ink, INK } from '../art/ink';
import type { PlaceId } from '../places';

const PINK = '#EE2C6E';
const GOLD = '#FBB41A';
const AQUA = '#0FA892';
const PURPLE = '#5B2EB2';
const LILAC = '#8B5CF6';
const BLUE = '#1FA3C4';
const GREEN = '#37B36B';
const ORANGE = '#E4572E';
const WOOD = '#8A4B2A';
const WOOD_DARK = '#663419';
const WHITE = '#FFFDF6';

/** A shape whose colour changes with the time of day. The colours are in room.css. */
const Lit = ({ d, fill, w = 3 }: { d: string; fill: string; w?: number }) => (
  <path d={d} className={`lit-${fill}`} stroke={INK} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);
const box = (x: number, y: number, w: number, h: number) => `M${x},${y + 1} L${x + w / 2},${y - 1} L${x + w},${y + 1} L${x + w - 1},${y + h} L${x + 1},${y + h}Z`;

const Plant = () => (
  <>
    <Ink d="M0,-28 Q-34,-46 -30,-84 Q-4,-70 0,-28 Q2,-86 26,-96 Q36,-56 0,-28 Q-10,-70 -2,-104 Q14,-72 0,-28" fill="#2BB673" />
    <Ink d="M-20,-30 L20,-30 L15,0 L-15,0Z" fill={PINK} />
  </>
);

const House = ({ x, w, h, wall, roof, window: at }: { x: number; w: number; h: number; wall: string; roof: string; window: [number, number] }) => (
  <>
    <Ink d={box(x, 136 - h, w, h + 8)} fill={wall} w={2.6} />
    <Ink d={`M${x - 5},${138 - h} L${x + w / 2},${116 - h} L${x + w + 5},${138 - h}Z`} fill={roof} w={2.6} />
    <Lit d={`M${at[0]},${at[1]} h11 v12 h-11Z`} fill="house" w={2.2} />
  </>
);

/** The street, through his window. The houses light up in the evening. */
const Window = () => (
  <>
    <Lit d="M8,8 L142,6 L143,144 L7,146Z" fill="sky" w={5} />
    <circle cx={112} cy={38} r={14} className="lit-orb" stroke={INK} strokeWidth={3} />
    <House x={14} w={34} h={36} wall={ORANGE} roof={PURPLE} window={[26, 110]} />
    <House x={96} w={38} h={30} wall={AQUA} roof={PINK} window={[110, 114]} />
    <House x={52} w={38} h={50} wall={GOLD} roof="#2F2560" window={[56, 98]} />
    <Lit d="M79,98 h8 v12 h-8Z" fill="house" w={2.2} />
    <Ink d="M75,7 L75,145 M8,76 L142,75" w={5} />
    <Ink d="M0,142 L150,141 L149,156 L1,156Z" fill={WHITE} w={4} />
  </>
);

const Notepad = ({ x, y, tilt, color, children }: { x: number; y: number; tilt: number; color: string; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <Ink d="M-22,-60 L22,-61 L23,0 L-23,0Z" fill="#FBF3E4" />
    <Ink d="M-22,-60 L22,-61 L22,-45 L-22,-44Z" fill={color} />
    <Ink d="M-13,-66 L-13,-55 M0,-67 L0,-56 M13,-67 L13,-56" w={2.8} />
    {children ?? <path d="M-14,-33 L14,-34 M-14,-22 L12,-23 M-14,-11 L4,-11" stroke={BLUE} strokeWidth={2.4} strokeLinecap="round" fill="none" />}
  </g>
);

const Shelf = () => (
  <>
    <Ink d="M30,104 L30,122 L44,104 M212,104 L212,122 L198,104" fill={WOOD_DARK} w={2.6} />
    <Ink d="M18,40 L33,39 L33,92 L18,92Z" fill={ORANGE} />
    <Ink d="M33,32 L47,32 L47,92 L33,92Z" fill={GREEN} />
    <Ink d="M47,46 L63,45 L63,92 L47,92Z" fill={LILAC} />
    <Notepad x={92} y={92} tilt={-4} color={PINK} />
    <Notepad x={144} y={91} tilt={5} color={BLUE}>
      <Eyes gap={8} y={-30} r={6.4} look={[1, 2]} />
      <Ink d="M-5,-14 Q0,-9 6,-14" w={2.4} />
    </Notepad>
    <g transform="translate(200 92) scale(.72)"><Plant /></g>
    <Ink d={box(6, 92, 228, 13)} fill={WOOD} />
  </>
);

/** The TV from the plan episode. */
const Tv = () => (
  <>
    <Ink d="M46,24 L30,6 M74,24 L92,5" w={4.4} />
    <circle cx={29} cy={6} r={6} fill={GOLD} stroke={INK} strokeWidth={2.8} />
    <circle cx={93} cy={5} r={6} fill={GOLD} stroke={INK} strokeWidth={2.8} />
    <Ink d="M10,26 Q10,22 15,22 L107,21 Q112,21 112,27 L113,97 Q113,103 107,103 L15,104 Q9,104 9,98Z" fill={LILAC} w={3.6} />
    <Ink d="M20,35 Q20,31 25,31 L97,30 Q102,30 102,35 L102,87 Q102,92 97,92 L25,93 Q20,93 20,88Z" fill="#FF9CC0" />
    <g transform="translate(61 0)"><Eyes gap={15} y={53} r={11.5} look={[3, 3]} /></g>
    <Ink d="M46,71 L78,70 Q75,88 61,88 Q49,87 46,71Z" fill="#4A1024" w={2.8} />
    <Ink d="M58,76 L69,81 L58,86Z" fill={WHITE} w={1.6} />
    <Ink d={box(0, 104, 122, 11)} fill={WOOD} />
    <Ink d="M20,115 L20,128 L32,115 M102,115 L102,128 L90,115" fill={WOOD_DARK} w={2.6} />
  </>
);

const Bed = () => (
  <>
    <Ink d="M6,24 Q6,10 22,10 L32,10 L33,150 L7,150Z" fill={WOOD} w={3.6} />
    <Ink d="M238,88 L254,88 L254,150 L239,150Z" fill={WOOD} w={3.6} />
    <Ink d="M30,84 L242,82 L242,106 L30,106Z" fill={WHITE} />
    <Ink d="M36,68 Q38,48 64,49 Q98,46 104,62 Q108,82 92,85 L44,87 Q34,84 36,68Z" fill="#fff" />
    <Ink d="M46,74 Q54,78 62,74" w={2.4} />
    <Ink d="M90,92 Q104,62 148,66 Q176,54 206,66 Q236,64 247,84 L248,128 Q222,140 196,130 Q160,144 130,131 Q104,138 92,126Z" fill="#7C6BE0" w={3.6} />
    <Ink d="M90,92 Q104,62 122,64 Q112,96 120,133 Q100,136 92,126Z" fill="#B9AEF5" />
    <Ink d="M150,86 Q168,92 176,84 M196,104 Q210,112 226,102 M146,114 Q158,118 166,112" w={2.6} />
  </>
);

const Desk = () => (
  <>
    <Ink d={box(20, 92, 13, 76)} fill={WOOD_DARK} />
    <Ink d={box(172, 92, 13, 76)} fill={WOOD_DARK} />
    <Ink d={box(124, 90, 50, 34)} fill={ORANGE} />
    <Ink d="M142,107 L156,107" w={4} />
    {/* The lamp */}
    <Ink d="M164,78 L176,40 L150,20" w={5} />
    <Ink d="M146,80 Q164,68 182,80Z" fill={PINK} />
    <Ink d="M160,8 L166,26 L128,44 Q124,20 160,8Z" fill={GOLD} />
    <Lit d="M131,43 Q142,50 150,36Z" fill="bulb" w={2.4} />
    {/* One question, on its own */}
    <g transform="translate(74 80) rotate(-4)">
      <Ink d="M-27,-66 L26,-67 L27,0 L-28,0Z" fill={WHITE} w={3.2} />
      <Ink d="M-9,-46 Q-9,-58 1,-57 Q12,-56 10,-45 Q8,-38 1,-36 L1,-30 M1,-22 L1,-21" w={6} />
      <Ink d="M-20,-13 L-12,-13 L-12,-6 L-20,-6Z M-4,-13 L4,-13 L4,-6 L-4,-6Z M12,-13 L20,-13 L20,-6 L12,-6Z" fill="#fff" w={2.2} />
    </g>
    <Ink d="M20,52 L16,78 M30,50 L30,78" w={5} />
    <Ink d="M10,60 L38,59 L36,82 L13,82Z" fill={BLUE} />
    <Ink d={box(4, 80, 196, 14)} fill={WOOD} w={3.4} />
  </>
);

const Toybox = () => (
  <>
    <g transform="translate(52 78) rotate(-10) scale(.44)"><Bulb /></g>
    {/* The dinner wheel */}
    <Ink d="M112,18 A32,32 0 1 1 111.9,18Z" fill={WHITE} w={3.4} />
    <Ink d="M112,50 L112,18 A32,32 0 0 1 142,40Z" fill={PINK} w={2.4} />
    <Ink d="M112,50 L142,60 A32,32 0 0 1 112,82Z" fill={GOLD} w={2.4} />
    <Ink d="M112,50 L82,60 A32,32 0 0 1 86,31Z" fill={AQUA} w={2.4} />
    <Ink d="M107,6 L118,6 L112,20Z" fill={INK} w={2} />
    <Ink d="M78,74 Q70,60 82,56 Q88,46 98,54 Q108,60 100,76Z" fill={WHITE} w={2.8} />
    <Ink d="M80,64 L88,62 L86,70 M92,58 L96,66" w={2} />
    <Ink d="M8,70 L156,68 L150,130 L14,131Z" fill={PINK} w={3.6} />
    <Ink d="M4,66 L160,64 L159,80 L5,81Z" fill="#FF6FA0" w={3.6} />
    <Ink d="M82,88 L87,99 L99,100 L90,108 L93,120 L82,113 L71,120 L74,108 L65,100 L77,99Z" fill={GOLD} w={2.8} />
  </>
);

const Door = () => (
  <>
    <Ink d="M0,8 L118,6 L118,228 L0,228Z" fill={WOOD_DARK} w={3.6} />
    <Ink d="M11,18 L107,17 L107,228 L11,228Z" fill="#F08A4B" w={3.4} />
    <Ink d="M24,134 L94,133 L94,212 L24,212Z" w={2.8} />
    <circle cx={95} cy={122} r={6.5} fill={GOLD} stroke={INK} strokeWidth={3} />
    {/* A lifebuoy, on a nail */}
    <Ink d="M58,32 L40,50 M58,32 L76,50" w={2.8} />
    <Ink d="M58,44 A32,32 0 1 1 57.9,44Z M58,63 A13,13 0 1 0 58.1,63Z" fill={WHITE} w={3.4} />
    <Ink d="M50,45 L66,45 L63,63 L53,63Z M50,107 L66,107 L63,88 L53,88Z M27,68 L27,84 L45,81 L45,71Z M89,68 L89,84 L71,81 L71,71Z" fill={PINK} w={2.6} />
  </>
);

/** Every object that opens a place, with the box it is drawn in. */
export const OBJECTS: Record<PlaceId, { box: string; Art: () => ReactNode }> = {
  street: { box: '-6 -2 162 164', Art: Window },
  tips: { box: '0 10 240 118', Art: Shelf },
  episodes: { box: '-6 -6 134 140', Art: Tv },
  calm: { box: '0 2 262 156', Art: Bed },
  test: { box: '-2 0 208 174', Art: Desk },
  toys: { box: '-2 -4 168 142', Art: Toybox },
  help: { box: '-6 0 130 234', Art: Door },
};

/* ---------- things that are just there ---------- */

const LIGHTS = [GOLD, PINK, '#6FF0E2'];
export const Lights = () => {
  const count = 12;
  const gap = 400 / count;
  const y = (x: number) => 8 + Math.abs(Math.sin((x / 400) * Math.PI * 3)) * 20;
  const wire = Array.from({ length: 41 }, (_, i) => `${i ? 'L' : 'M'}${i * 10},${y(i * 10).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 400 46" className="lights" aria-hidden="true" focusable="false">
      <path d={wire} fill="none" stroke={INK} strokeWidth={2.6} />
      {Array.from({ length: count }, (_, i) => (i + 0.5) * gap).map((x, i) => (
        <g key={x}>
          <circle cx={x} cy={y(x) + 7} r={13} fill={LIGHTS[i % 3]} className="lights__glow" />
          <circle cx={x} cy={y(x) + 7} r={6} fill={LIGHTS[i % 3]} stroke={INK} strokeWidth={2.4} />
        </g>
      ))}
    </svg>
  );
};

const Poster = () => (
  <>
    <Ink d="M2,4 L78,0 L80,98 L4,100Z" fill={GOLD} w={3.4} />
    <g fill={INK} fontWeight={800} textAnchor="middle" stroke="none" transform="rotate(-2 40 50)">
      <text x={41} y={46} fontSize={27}>DO</text>
      <text x={41} y={72} fontSize={21}>STUFF</text>
    </g>
    <Ink d="M30,-2 L50,-3 L49,8 L31,8Z" fill={PINK} w={2} />
  </>
);

const Sock = () => (
  <>
    <Ink d="M-10,-34 L11,-34 L11,-6 Q24,0 22,12 Q10,20 -4,12 L-10,2Z" fill={PINK} />
    <Ink d="M-10,-25 L11,-25" w={2.4} />
  </>
);

const Trousers = () => (
  <>
    <Ink d="M-26,-36 L26,-37 L32,36 L8,37 L0,-8 L-8,37 L-32,36Z" fill={BLUE} />
    <Ink d="M-26,-26 L26,-27" w={2.2} />
  </>
);

/** Cold since this morning. */
const Mug = () => (
  <>
    <Ink d="M20,-32 Q44,-34 42,-16 Q40,-4 20,-8" w={5} />
    <Ink d="M-22,-42 L22,-43 L20,0 L-20,0Z" fill={AQUA} />
    <ellipse cy={-42} rx={22} ry={5} fill="#5A3416" stroke={INK} strokeWidth={2.6} />
    <Eyes gap={8} y={-24} r={5.5} look={[0, 1]} />
    <Ink d="M-5,-11 Q0,-15 5,-11" w={2.2} />
  </>
);

export const PROPS = {
  mess: { box: MESS_BOX, Art: Mess },
  poster: { box: '-6 -8 92 114', Art: Poster },
  sock: { box: '-22 -42 52 68', Art: Sock },
  trousers: { box: '-42 -46 84 92', Art: Trousers },
  mug: { box: '-32 -58 86 70', Art: Mug },
} satisfies Record<string, { box: string; Art: () => ReactNode }>;

/** Small pictures for the bottom menu. All 32 units square. */
const ICONS = {
  tips: <><Ink d="M7,7 L25,6 L26,28 L6,28Z" fill={WHITE} w={2.4} /><Ink d="M7,7 L25,6 L25,13 L7,13Z" fill={PINK} w={2.4} /><Ink d="M12,3 L12,9 M20,3 L20,9 M11,19 L21,19 M11,24 L17,24" w={2.2} /></>,
  test: <><Ink d="M6,5 L26,4 L27,28 L5,28Z" fill={WHITE} w={2.4} /><Ink d="M12,13 Q12,8 16,8.5 Q21,9 20,13 Q19,16 16,17 L16,19 M16,23.5 L16,24" w={3} /></>,
  toys: <><Ink d="M5,14 L27,13 L26,28 L6,28Z" fill={PINK} w={2.4} /><Ink d="M4,11 L28,10 L28,16 L4,16Z" fill={GOLD} w={2.4} /><Ink d="M16,19 L17.5,22 L21,22 L18,24 L19,27 L16,25 L13,27 L14,24 L11,22 L14.5,22Z" fill={WHITE} w={1.6} /></>,
  street: <><Ink d="M6,14 L26,14 L26,28 L6,28Z" fill={AQUA} w={2.4} /><Ink d="M3,15 L16,4 L29,15Z" fill={PURPLE} w={2.4} /><Ink d="M13,19 L19,19 L19,25 L13,25Z" fill={GOLD} w={2.2} /></>,
  help: <><Ink d="M16,3 A13,13 0 1 1 15.9,3Z M16,11 A5,5 0 1 0 16.1,11Z" fill={WHITE} w={2.4} /><Ink d="M13,3.5 L19,3.5 L18,11 L14,11Z M13,28.5 L19,28.5 L18,21 L14,21Z M3.5,13 L3.5,19 L11,18 L11,14Z M28.5,13 L28.5,19 L21,18 L21,14Z" fill={PINK} w={1.8} /></>,
  more: <>{[7, 16, 25].map((x) => <circle key={x} cx={x} cy={16} r={3.6} fill={INK} />)}</>,
};
export const MenuIcon = ({ name }: { name: string }) => <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">{ICONS[name as keyof typeof ICONS]}</svg>;
