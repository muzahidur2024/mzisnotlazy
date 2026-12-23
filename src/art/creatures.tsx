/** Creatures from the MZ episodes, ported from `reference/art-source/`. */
import { Eyes, Ink, INK } from './ink';

export const MESS_BOX = '-130 -190 270 205';
/** The laundry pile that watches him. From the messy room episode. */
export const Mess = () => (
  <>
    <Ink d="M-92,-50 Q-124,-70 -122,-104 M92,-50 Q124,-70 122,-104" w={9} />
    <Ink d="M-104,0 Q-118,-56 -70,-84 Q-52,-142 0,-144 Q56,-142 70,-84 Q118,-56 104,0Z" fill="#8B5CF6" w={4} />
    <Ink d="M-102,-2 Q-110,-48 -66,-56 Q-34,-36 -24,-2Z" fill="#EE2C6E" />
    <Ink d="M24,-2 Q32,-42 70,-54 Q110,-44 102,-2Z" fill="#0FA892" />
    <Ink d="M-24,-2 Q-16,-22 4,-24 Q22,-18 24,-2Z" fill="#fff" />
    <Ink d="M-66,-88 Q-46,-140 2,-143 Q46,-136 48,-112 Q0,-104 -66,-88Z" fill="#FBB41A" />
    <Ink d="M-52,-78 L-40,-84 M-88,-30 L-74,-36 M76,-26 L88,-22" w={2.4} />
    <g transform="translate(58 -112) rotate(24)">
      <Ink d="M-10,-34 L11,-34 L11,-6 Q24,0 22,12 Q10,20 -4,12 L-10,2Z" fill="#37B36B" />
      <Ink d="M-10,-25 L11,-25" w={2.4} />
    </g>
    <Eyes gap={24} y={-76} r={15} look={[4, 2]} />
    <Ink d="M-20,-46 Q0,-28 20,-46 Q0,-40 -20,-46Z" fill="#4A1024" w={2.6} />
  </>
);

export const BULB_BOX = '-86 -184 172 196';
/** Every new idea he has ever had. From the unfinished ideas episode. */
export const Bulb = () => (
  <>
    <Ink d="M-11,-24 L-11,-4 M11,-24 L11,-4" w={4} />
    <Ink d="M-25,0 Q-25,-9 -15,-8 L-7,-5 L-7,0Z M25,0 Q25,-9 15,-8 L7,-5 L7,0Z" fill="#EE2C6E" w={2.4} />
    <g stroke="#FBB41A" strokeWidth={6} strokeLinecap="round">
      {[0, 45, 135, 180, 225, 270, 315].map((deg) => (
        <path key={deg} d="M60,0 L74,0" transform={`translate(0 -96) rotate(${deg})`} fill="none" />
      ))}
    </g>
    <Ink d="M-34,-74 Q-56,-70 -58,-52 M34,-74 Q58,-84 56,-108" w={4} />
    <Ink d="M-20,-52 L20,-52 L17,-22 L-17,-22Z" fill="#C9C2DE" w={3.4} />
    <Ink d="M-20,-42 L20,-44 M-18,-32 L18,-34" w={2.6} />
    <Ink d="M-22,-54 Q-46,-74 -46,-100 Q-44,-142 0,-143 Q44,-142 46,-100 Q46,-74 22,-54Z" fill="#FFE36B" w={4} />
    <path d="M-30,-112 Q-26,-128 -12,-132" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
    <Eyes gap={12.4} y={-100} r={9.5} look={[2, 1]} />
    <Ink d="M-9.5,-85 Q0,-72 9.5,-85Z" fill="#4A1024" w={2.6} />
  </>
);

export const TASK_BOX = '-62 -126 124 136';
/** The thing he can't start. From the first episode. */
export const Task = () => (
  <>
    <Ink d="M-13,-20 L-14,-3 M13,-20 L14,-3" w={4} />
    <Ink d="M-24,0 L-24,-5 Q-16,-9 -8,-3 L-8,0Z M24,0 L24,-5 Q16,-9 8,-3 L8,0Z" fill="#EE2C6E" w={2.4} />
    <Ink d="M-30,-62 Q-46,-52 -29,-42 M30,-62 Q46,-52 29,-42" w={4} />
    <Ink d="M-31,-104 L18,-105 L32,-91 L31,-19 L-31,-18Z" fill="#fff" />
    <Ink d="M18,-105 L18,-91 L32,-91" fill="#DCD2EE" w={2.4} />
    <text x={-3} y={-84} fontSize={17} fontWeight={800} fill="#EE2C6E" textAnchor="middle" stroke="none">TASK</text>
    <Eyes gap={11} y={-64} r={8} look={[-2, 0]} />
    <Ink d="M-6,-47 L6,-47" w={2.6} />
    <Ink d="M-20,-33 L-12,-33 L-12,-25 L-20,-25Z" fill="#fff" w={2} />
    <path d="M-6,-29 L20,-29" stroke={INK} strokeWidth={2.2} strokeLinecap="round" fill="none" />
  </>
);
