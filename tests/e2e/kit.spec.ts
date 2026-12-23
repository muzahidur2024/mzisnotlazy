import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PLACES } from '../../src/places';

for (const path of ['/', '/kit', '/kit/mz', ...Object.keys(PLACES).map((id) => `/${id}`)]) {
  test(`${path} is clean: no errors, no sideways scroll, accessible`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    await page.goto(path, { waitUntil: 'networkidle' });

    expect(problems).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    expect(await page.evaluate(() => document.fonts.check('800 20px Grandstander'))).toBe(true);
    await expect(page.locator('h1')).toHaveCount(1);
    expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);
  });
}

test('first view is under 2 MB', async ({ page }) => {
  let bytes = 0;
  page.on('response', async (r) => { bytes += (await r.body().catch(() => Buffer.alloc(0))).length; });
  await page.goto('/', { waitUntil: 'networkidle' });
  console.log(`the room weighs ${Math.round(bytes / 1000)} KB, unpacked`);
  expect(bytes).toBeLessThan(2_000_000);
});

test('Calm mode works by keyboard, stops movement and is remembered', async ({ page }) => {
  await page.goto('/kit');
  const calm = page.getByRole('button', { name: /calm mode/i });
  await calm.focus();
  await page.keyboard.press('Enter');
  await expect(calm).toHaveAttribute('aria-pressed', 'true');
  await expect(calm).toHaveCSS('transition-duration', '0s');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Calm mode: on' })).toBeVisible();
});
