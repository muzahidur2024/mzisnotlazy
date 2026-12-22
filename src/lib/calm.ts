/** Calm mode: chosen on the site, or in the device's own "reduce motion" setting. */
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)');

export const isCalm = () => 'calm' in document.documentElement.dataset || reduced().matches;

export function setCalm(on: boolean) {
  document.documentElement.toggleAttribute('data-calm', on);
  try { localStorage.setItem('calm', on ? '1' : '0'); } catch { /* private window: it just won't be remembered */ }
}

/** Calls back whenever Calm mode changes. Returns a function that stops listening. */
export function onCalmChange(tell: (calm: boolean) => void) {
  const check = () => tell(isCalm());
  const query = reduced();
  const watch = new MutationObserver(check);
  watch.observe(document.documentElement, { attributeFilter: ['data-calm'] });
  query.addEventListener('change', check);
  return () => { watch.disconnect(); query.removeEventListener('change', check); };
}
