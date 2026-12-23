import { test } from '@playwright/test';

// Proof for the owner. Only runs when asked: PICTURES=1 npm run test:e2e -- pictures
test.skip(!process.env.PICTURES, 'set PICTURES=1 to save new pictures');

test('step 3: the room', async ({ page }, info) => {
  const save = (name: string) =>
    page.screenshot({ path: `progress/step-03/${name}-${info.project.name}.jpg`, type: 'jpeg', quality: 62, scale: 'css' });
  for (const [name, hour] of [['day', 12], ['evening', 18], ['night', 23]] as const) {
    await page.clock.install({ time: new Date(2026, 11, 24, hour) });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(700);
    await save(name);
  }
  await page.goto('/help', { waitUntil: 'networkidle' });
  await save('not-yet');
});
