import { isCalm, onCalmChange } from '../lib/calm';

/** How far the very front moves, in pixels. */
const REACH = { x: 13, y: 6 };

/** Paper layers slide past each other a little, like a pop-up book held in your hands. Still when you are. */
export function shiftWithPointer(room: HTMLElement) {
  const layers = [...room.querySelectorAll<HTMLElement>('[data-depth]')].map((el) => ({ el, depth: Number(el.dataset.depth) }));
  const at = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };
  let last = 0;
  let frame = 0;

  const draw = () => layers.forEach(({ el, depth }) => { el.style.translate = `${(-at.x * REACH.x * depth).toFixed(2)}px ${(-at.y * REACH.y * depth).toFixed(2)}px`; });
  const step = (now: number) => {
    const ease = 1 - Math.exp(-Math.min(50, now - last) / 160);
    last = now;
    at.x += (to.x - at.x) * ease;
    at.y += (to.y - at.y) * ease;
    const there = Math.abs(to.x - at.x) + Math.abs(to.y - at.y) < 0.003;
    draw();
    frame = there ? 0 : requestAnimationFrame(step);
  };
  const point = (e: PointerEvent) => {
    if (isCalm()) return;
    to.x = (e.clientX / innerWidth) * 2 - 1;
    to.y = (e.clientY / innerHeight) * 2 - 1;
    if (!frame) { last = performance.now(); frame = requestAnimationFrame(step); }
  };
  addEventListener('pointermove', point, { passive: true });
  onCalmChange((calm) => {
    if (!calm) return;
    cancelAnimationFrame(frame);
    frame = 0;
    at.x = at.y = to.x = to.y = 0;
    draw();
  });
}
