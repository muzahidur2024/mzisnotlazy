import { expect, test } from '@playwright/test';

// Real time only means something when nothing else is running: npm run test:smooth
test.skip(!process.env.SMOOTH, 'set SMOOTH=1, and run it alone');

for (const path of ['/kit/mz', '/']) test(`${path} stays smooth on a CPU slowed down 4 times`, async ({ page }) => {
  await page.goto(path, { waitUntil: 'networkidle' });
  await (await page.context().newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: 4 });
  const frames = await page.evaluate(() => new Promise<number[]>((done) => {
    const times: number[] = [];
    const body = document.querySelector('.mz-live [data-zone=body]')!;
    const tick = (now: number) => {
      times.push(now);
      const i = times.length;
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: 195 + 180 * Math.sin(i / 12), clientY: 300 + 250 * Math.cos(i / 17) }));
      if (i % 60 === 0) body.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      if (i < 300) requestAnimationFrame(tick); else done(times.slice(1).map((t, n) => t - times[n]!).sort((a, b) => a - b));
    };
    requestAnimationFrame(tick);
  }));
  const typical = frames[150]!;
  const slow = frames.filter((f) => f > 25).length;
  console.log(`typical frame ${typical.toFixed(1)} ms, ${slow} of ${frames.length} were late`);
  expect(typical).toBeLessThan(18);
  expect(slow).toBeLessThan(frames.length * 0.05);
});
