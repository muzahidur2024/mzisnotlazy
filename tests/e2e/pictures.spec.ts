import { test } from '@playwright/test';

// Proof for the owner. Only runs when asked: PICTURES=1 npm run test:e2e -- pictures
test.skip(!process.env.PICTURES, 'set PICTURES=1 to save new pictures');

test('step 2: live MZ', async ({ page }, info) => {
  const save = (name: string, fullPage = false) =>
    page.screenshot({ path: `progress/step-02/${name}-${info.project.name}.jpg`, type: 'jpeg', quality: 58, fullPage, scale: 'css' });
  await page.goto('/kit/mz', { waitUntil: 'networkidle' });
  await page.mouse.move(info.project.use.viewport!.width - 10, 60);
  await page.waitForTimeout(700);
  await save('moods', true);
  await page.getByRole('button', { name: 'Stand up' }).click();
  await page.getByRole('button', { name: 'Restless' }).click();
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(800);
  await page.locator('.mz-live [data-zone=body]').first().dispatchEvent('click');
  await page.waitForTimeout(700);
  await save('tapped');
});
