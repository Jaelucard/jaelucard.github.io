import { expect, test } from '@playwright/test';

test('Rascasse loads from the menu and returns directly to the portfolio', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 660 });
  await page.goto('/#top');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('link', { name: 'Rascasse', exact: true }).click();
  await expect(page).toHaveURL(/\/rascasse\/$/);
  await expect(page.getByRole('heading', { name: 'Rascasse Productions' })).toBeVisible();
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://jarrodlow.com/rascasse/');
  await expect(page.locator('header video')).toHaveJSProperty('paused', true);
  await expect(page.getByRole('link', { name: 'Instagram' })).toHaveAttribute('href', 'https://www.instagram.com/rascasseproductions/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('link', { name: 'Skills' }).click();
  await expect(page.locator('#skills')).toBeInViewport();
});

test('the film viewer loads on demand and restores keyboard focus', async ({ page }) => {
  await page.goto('/rascasse/');
  const work = page.getByRole('region', { name: 'Selected work' });
  await expect(work.getByRole('link')).toHaveCount(3);
  await expect(work.getByRole('heading', { level: 3 })).toHaveText(['Spa-Francorchamps', 'Sepang, Turn 15', 'Marina']);
  await expect(page.getByRole('button', { name: /^Preview /i })).toHaveCount(3);
  await expect(page.locator('header video')).toHaveAttribute('poster', '/media/rascasse/spa.webp');
  await page.getByRole('button', { name: 'List view' }).click();
  await expect(page.getByRole('button', { name: 'List view' })).toHaveAttribute('aria-pressed', 'true');
  const film = work.getByRole('link', { name: /Spa-Francorchamps/ });
  await expect(page.locator('dialog video')).toHaveCount(0);
  await film.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'Spa-Francorchamps' });
  await expect(dialog.locator('video')).toHaveAttribute('src', '/media/rascasse/spa.mp4');
  await expect(dialog.getByRole('button', { name: 'Close film' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(film).toBeFocused();
});

test('film links work without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await page.goto('/rascasse/');
  await expect(page.getByRole('button', { name: 'List view' })).toHaveCount(0);
  const links = page.locator('main a[href$=".mp4"]');
  await expect(links).toHaveCount(4);
  for (const link of await links.all()) {
    const response = await page.request.head(await link.getAttribute('href'));
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toBe('video/mp4');
  }
  await page.close();
});
