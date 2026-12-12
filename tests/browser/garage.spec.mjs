import { expect, test } from '@playwright/test';

const models = [
  ['2004 Ferrari F2004', 'f2004'],
  ['2026 Ferrari SF-26 Monza', 'sf26-monza'],
  ['2024 Ferrari SF-24', 'sf24'],
  ['1951 Ferrari 375 F1', '375-f1'],
  ['1958 Ferrari Dino 246 F1', '246-dino'],
  ['2007 Ferrari F2007', 'f2007'],
  ['1976 Ferrari 312 T2', '312-t2'],
];

async function expectModel(page, index) {
  const [label, id] = models[index];
  await expect(page.locator('.car-caption span')).toHaveText(label.toUpperCase(), { useInnerText: true });
  const image = page.locator('.illustration img');
  await expect(image).toHaveAttribute('src', '/assets/cars/' + id + '-900.webp');
  await image.evaluate(img => img.decode());
  await expect(page.locator('.nameplate')).toBeInViewport({ ratio: .99 });
}

test('refresh shows each Ferrari once per cycle and only loads the selected illustration', async ({ page }) => {
  const requests = [];
  page.on('request', request => {
    if (request.url().includes('/assets/cars/')) requests.push(request.url().split('/').pop());
  });
  await page.goto('/#top');
  for (let i = 0; i <= models.length; i++) {
    if (i) await page.reload();
    const index = i % models.length;
    await expectModel(page, index);
    expect(requests.splice(0)).toEqual([models[index][1] + '-900.webp']);
  }
});

test('keyboard selection wraps around and the race print uses that same car', async ({ page }) => {
  await page.goto('/#top');
  await expectModel(page, 0);
  const previous = page.getByRole('button', { name: 'Previous Ferrari' });
  const next = page.getByRole('button', { name: 'Next Ferrari' });
  await previous.press('Enter');
  await expectModel(page, 6);
  await expect(previous).toBeFocused();
  await next.press('Space');
  await expectModel(page, 0);
  await next.press('Enter');
  await expectModel(page, 1);
  await page.getByRole('button', { name: 'Lap replay' }).click();
  const artwork = page.waitForResponse('**/cars/sf26-monza-1800.webp');
  await page.getByRole('button', { name: 'Race print' }).click();
  expect((await artwork).ok()).toBe(true);
  await expect(page.getByRole('link', { name: /Save PNG/ })).toBeVisible();
  await page.keyboard.press('Escape');
  await expectModel(page, 1);
  await page.reload();
  await expectModel(page, 2);
});

test('an unavailable image leaves the profile usable and the next car recovers', async ({ page }) => {
  await page.route('**/assets/cars/f2004-*.webp', route => route.abort());
  await page.goto('/#top');
  await expect(page.getByText('Illustration unavailable')).toBeVisible();
  await expect(page.getByRole('link', { name: 'View projects' })).toBeInViewport();
  await page.getByRole('button', { name: 'Next Ferrari' }).click();
  await expectModel(page, 1);
  await expect(page.getByText('Illustration unavailable')).toHaveCount(0);
});

test.describe('mobile Ferrari selector', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  test('touch and reload still work when session storage is blocked', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, 'sessionStorage', {
        get() { throw new DOMException('Blocked', 'SecurityError'); },
      });
    });
    await page.goto('/#top');
    await expectModel(page, 0);
    const original = await page.locator('.nameplate').boundingBox();
    await page.getByRole('button', { name: 'Next Ferrari' }).tap();
    await expectModel(page, 1);
    expect(await page.locator('.nameplate').boundingBox()).toEqual(original);
    await page.reload();
    await expectModel(page, 2);
    await page.getByRole('button', { name: 'Previous Ferrari' }).tap();
    await expectModel(page, 1);
  });
});
