import { isCalm } from './calm';
import { play } from './sound';

/**
 * Opening a place: a sheet of its paper unfolds from what you tapped until it fills
 * the screen. The next page starts behind that same paper and rips it in half (see Base.astro).
 * They are normal links, so without this script, or in Calm mode, they just open.
 */
export function openWithPaper() {
  let busy = false;

  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-open]');
    if (!link || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.pathname === location.pathname) return;
    play('rip');
    if (isCalm()) return;
    e.preventDefault();
    if (busy) return;
    busy = true;

    const from = (link.querySelector('.sticker') ?? link).getBoundingClientRect();
    const x = from.left + from.width / 2 - innerWidth / 2;
    const y = from.top + from.height / 2 - innerHeight / 2;
    const small = Math.max(0.08, from.width / innerWidth);
    const sheet = document.createElement('div');
    sheet.className = 'unfold';
    sheet.style.setProperty('--arrive', link.dataset.open!);
    sheet.setAttribute('aria-hidden', 'true');
    document.body.append(sheet);

    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      try { sessionStorage.setItem('arrive', JSON.stringify({ paper: link.dataset.open, at: Date.now() })); } catch { /* it just opens without the rip */ }
      location.href = link.href;
    };
    sheet.animate([
      { transform: `translate(${x}px, ${y}px) scale(${small}, ${small * 0.5}) perspective(900px) rotateX(-88deg) rotate(-5deg)` },
      { transform: `translate(${x * 0.6}px, ${y * 0.6}px) scale(${Math.min(1, small + 0.25)}) perspective(900px) rotateX(0deg) rotate(-4deg)`, offset: 0.45, easing: 'cubic-bezier(.5,0,.3,1)' },
      { transform: 'translate(0, 0) scale(1.12) perspective(900px) rotateX(0deg) rotate(0deg)' },
    ], { duration: 460, easing: 'ease-out', fill: 'forwards' }).finished.then(go, go);
    setTimeout(go, 800);
  });

  // Coming back with the back button can show the old page exactly as it was left: covered in paper.
  addEventListener('pageshow', () => {
    busy = false;
    document.querySelectorAll('.unfold').forEach((sheet) => sheet.remove());
  });
}
