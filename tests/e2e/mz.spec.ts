import { expect, test, type Page } from '@playwright/test';
import { MOOD_LIST, MOODS } from '../../src/mz/moods';

const pupil = (page: Page) => page.locator('.mz-live [data-part=pupil]').first();
const thread = (page: Page) => page.locator('.mz-live [data-part=thread]').last();
const face = (page: Page) => page.locator('.mz-live svg');
const says = (page: Page) => page.getByRole('status');
/** Everything he is doing right now, as text. */
const pose = (page: Page) => page.locator('.mz-live svg').evaluate((svg) => [...svg.querySelectorAll('[data-part]')].map((e) => `${e.getAttribute('transform')}${e.getAttribute('d')}`).join());

test.beforeEach(async ({ page }) => {
  await page.goto('/kit/mz', { waitUntil: 'networkidle' });
});

test('all nine moods show, and never leave his eyes stuck shut', async ({ page }) => {
  for (const mood of MOOD_LIST) {
    await page.getByRole('button', { name: MOODS[mood].label, exact: true }).click();
    await expect(face(page)).toHaveAttribute('data-face', mood);
    await expect(page.getByRole('button', { name: /Poke MZ/ })).toHaveAccessibleName(`Poke MZ. He looks ${MOODS[mood].looks}.`);
  }
  // Fast switching, faster than one change takes.
  for (const mood of ['hurt', 'fine', 'restless', 'guilty'] as const) {
    await page.getByRole('button', { name: MOODS[mood].label, exact: true }).dispatchEvent('click');
  }
  await expect(face(page)).toHaveAttribute('data-face', 'guilty');
  await expect(face(page)).not.toHaveAttribute('data-blink');
});

test('eyes and thread follow the pointer', async ({ page }) => {
  const x = async () => Number(/translate\(([-\d.]+)/.exec((await pupil(page).getAttribute('transform'))!)![1]);
  const tip = async () => Number(/([-\d.]+),[-\d.]+$/.exec((await thread(page).getAttribute('d'))!)![1]);
  await page.mouse.move(1, 200);
  await expect.poll(x).toBeLessThan(-2);
  const left = await tip();
  await page.mouse.move(page.viewportSize()!.width - 1, 200);
  await expect.poll(x).toBeGreaterThan(2);
  await expect.poll(tip).toBeGreaterThan(left + 6);
});

test('he looks at what the keyboard is on', async ({ page }) => {
  const y = async () => Number(/ ([-\d.]+)\)/.exec((await pupil(page).getAttribute('transform'))!)![1]);
  await page.getByRole('button', { name: /Poke MZ/ }).focus();
  await page.keyboard.press('Tab');
  await expect.poll(y).toBeGreaterThan(2);
});

test('breathes and blinks', async ({ page }) => {
  const before = await pose(page);
  await expect.poll(() => pose(page)).not.toBe(before);
  await page.waitForFunction(() => document.querySelector('.mz-live svg')!.hasAttribute('data-blink'), undefined, { polling: 'raf', timeout: 8000 });
  await expect(face(page)).not.toHaveAttribute('data-blink');
});

test('answers a tap, then a key press, then goes back to his mood', async ({ page }) => {
  const first = await says(page).innerText();
  await page.locator('.mz-live [data-zone=body]').first().click({ position: { x: 60, y: 60 } });
  await expect(face(page)).toHaveAttribute('data-face', 'hello');
  await expect(says(page)).not.toHaveText(first);
  const second = await says(page).innerText();
  await page.keyboard.press('Enter');
  await expect(says(page)).not.toHaveText(second);
  await expect(face(page)).toHaveAttribute('data-face', 'understood');
});

test('sits and stands', async ({ page }) => {
  const height = () => page.locator('.mz-live [data-part=head]').last().evaluate((e) => e.getBoundingClientRect().top);
  const sitting = await height();
  await page.getByRole('button', { name: 'Stand up' }).click();
  await expect.poll(height).toBeLessThan(sitting - 30);
});

test('Calm mode holds him still but keeps his moods and his answers', async ({ page }) => {
  await page.getByRole('button', { name: /Calm mode/ }).click();
  const before = await pose(page);
  await page.mouse.move(2, 2);
  await page.waitForTimeout(700);
  expect(await pose(page)).toBe(before);

  await page.getByRole('button', { name: 'Shut down' }).click();
  await expect(face(page)).toHaveAttribute('data-face', 'shutdown');
  const quiet = await pose(page);
  await page.getByRole('button', { name: /Poke MZ/ }).press('Enter');
  await expect(says(page)).toHaveText(/Not right now/);
  await page.waitForTimeout(400);
  expect(await pose(page)).toBe(quiet);
});

test('holds still when the device asks for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const before = await pose(page);
  await page.waitForTimeout(500);
  expect(await pose(page)).toBe(before);
});
