import { expect, test, type Page } from '@playwright/test';
import { MENU, MORE, PLACES, type PlaceId } from '../../src/places';

const ids = Object.keys(PLACES) as PlaceId[];
const room = (page: Page) => page.getByRole('main');
const menu = (page: Page) => page.getByRole('navigation', { name: 'Menu' });

test.beforeEach(async ({ page }) => { await page.goto('/', { waitUntil: 'networkidle' }); });

const arrived = async (page: Page, id: PlaceId) => {
  await expect(page).toHaveURL(new RegExp(`/${id}/?$`));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(PLACES[id].title);
  await expect(page.locator('.rip')).toBeHidden();
};

for (const id of ids) {
  test(`${id}: opens from the room by tapping the drawing, and by keyboard`, async ({ page }) => {
    const link = room(page).getByRole('link', { name: PLACES[id].label, exact: true });
    // Tap a spot on the drawing itself that nothing else covers.
    const spot = await link.evaluate((a) => {
      const b = a.querySelector('svg')!.getBoundingClientRect();
      for (let y = 0.1; y < 1; y += 0.1) for (let x = 0.1; x < 1; x += 0.1) {
        const at = { x: b.left + b.width * x, y: b.top + b.height * y };
        const hit = document.elementFromPoint(at.x, at.y);
        if (hit?.closest('svg') && a.contains(hit)) return at;
      }
      return null;
    });
    expect(spot).not.toBeNull();
    await page.mouse.click(spot!.x, spot!.y);
    await arrived(page, id);

    await page.goBack();
    await expect(page.locator('.unfold')).toHaveCount(0);
    await link.focus();
    await page.keyboard.press('Enter');
    await arrived(page, id);
  });
}

test('every place opens from the menu', async ({ page }) => {
  for (const id of [...MENU, ...MORE]) {
    if (MORE.includes(id)) await menu(page).getByRole('button', { name: 'More' }).click();
    await menu(page).getByRole('link', { name: PLACES[id].menu }).click();
    await arrived(page, id);
  }
  await page.getByRole('banner').getByRole('link', { name: 'MZ’s room' }).click();
  await expect(page.locator('.room')).toBeVisible();
});

test('Tab reaches every place, and every label is big enough to tap', async ({ page }) => {
  const reached = new Set<string>();
  for (let i = 0; i < 24; i++) {
    await page.keyboard.press('Tab');
    reached.add(await page.evaluate(() => document.activeElement?.closest('main') ? document.activeElement.getAttribute('href') ?? '' : ''));
  }
  for (const id of ids) expect(reached).toContain(`/${id}`);
  for (const label of await page.locator('.thing__label').all()) expect((await label.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test('no label hides another, on any screen', async ({ page }) => {
  for (const [width, height] of [[360, 640], [390, 844], [820, 1180], [844, 390], [1280, 640], [1440, 900], [1920, 1080]] as const) {
    await page.setViewportSize({ width, height });
    const boxes = await page.locator('.thing__label, .room__name .paper:last-child, .top__switches button').evaluateAll((all) => all.map((e) => { const b = e.getBoundingClientRect(); return { name: e.textContent, l: b.left, r: b.right, t: b.top, b: b.bottom }; }));
    const clashes = boxes.flatMap((a, i) => boxes.slice(i + 1).filter((b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 6 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 9).map((b) => `${a.name} / ${b.name}`));
    expect(clashes, `${width}x${height}`).toEqual([]);
    for (const b of boxes) { expect(b.l, `${b.name} at ${width}`).toBeGreaterThanOrEqual(-2); expect(b.r, `${b.name} at ${width}`).toBeLessThanOrEqual(width + 2); }
  }
});

test('the light follows the local time', async ({ page }) => {
  for (const [hour, time] of [[9, 'day'], [18, 'evening'], [23, 'night']] as const) {
    await page.clock.setFixedTime(new Date(2026, 11, 24, hour));
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-time', time);
  }
});

test('the layers shift with the pointer, then hold still', async ({ page }) => {
  const shift = () => page.locator('.thing--toys').evaluate((e) => (e as HTMLElement).style.translate);
  await page.mouse.move(5, 300);
  await expect.poll(async () => parseFloat(await shift())).toBeGreaterThan(12);
  await page.waitForTimeout(1500);
  const before = await shift();
  await page.waitForTimeout(300);
  expect(await shift()).toBe(before);
});

test('Calm mode: nothing shifts, places open at once, and it is remembered', async ({ page }) => {
  await page.getByRole('button', { name: /Calm mode/ }).click();
  await page.mouse.move(5, 300);
  await page.waitForTimeout(300);
  expect(await page.locator('.thing--toys').evaluate((e) => parseFloat((e as HTMLElement).style.translate || '0'))).toBeCloseTo(0);
  await page.evaluate(() => new MutationObserver((m) => m.forEach((r) => r.addedNodes.forEach((n) => (n as Element).className === 'unfold' && sessionStorage.setItem('unfolded', '1')))).observe(document.body, { childList: true }));
  await menu(page).getByRole('link', { name: 'Tips' }).click();
  await arrived(page, 'tips');
  expect(await page.evaluate(() => sessionStorage.getItem('unfolded'))).toBeNull();
  await expect(page.getByRole('button', { name: 'Calm mode: on' })).toBeVisible();
});

test('sound is off until asked for, then remembered', async ({ page }) => {
  await page.evaluate(() => { const real = AudioContext.prototype.createOscillator; AudioContext.prototype.createOscillator = function () { document.body.dataset.played = 'yes'; return real.call(this); }; });
  await page.locator('#mess').click();
  await expect(page.locator('body')).not.toHaveAttribute('data-played');
  await page.getByRole('button', { name: 'Sound: off' }).click();
  await expect(page.locator('body')).toHaveAttribute('data-played', 'yes');
  await page.reload();
  await expect(page.getByRole('button', { name: 'Sound: on' })).toBeVisible();
});

test('MZ and the laundry answer back', async ({ page }) => {
  await page.getByRole('button', { name: /Poke MZ/ }).press('Enter');
  await expect(page.locator('.room-mz').getByRole('status')).not.toHaveText('What’s up?');
  const mess = page.getByRole('button', { name: /laundry/ });
  await mess.press('Enter');
  await expect(page.locator('.mess__says')).toHaveText(/chair under me/);
  await mess.press('Enter');
  await expect(page.locator('.mess__says')).toHaveText(/a system/);
});

test('help has somewhere to turn, even before it is finished', async ({ page }) => {
  await page.goto('/help');
  await expect(page.getByText('call your local emergency number')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Find A Helpline' })).toHaveAttribute('href', 'https://findahelpline.com/');
});

test('without scripts, places are still plain links', async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL })).newPage();
  await page.goto('/');
  await room(page).getByRole('link', { name: 'Notepads' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(PLACES.tips.title);
});
