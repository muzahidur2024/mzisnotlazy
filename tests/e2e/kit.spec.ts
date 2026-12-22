import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of ['/', '/kit']) {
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
  await page.goto('/kit', { waitUntil: 'networkidle' });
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

test('save pictures', async ({ page }, info) => {
  for (const [path, name] of [['/', 'home'], ['/kit', 'kit']] as const) {
    await page.goto(path, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `progress/step-01/${name}-${info.project.name}.jpg`, type: 'jpeg', quality: 72, fullPage: true, scale: 'css' });
  }
});
