import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('the project board filters the eight projects and keeps the selection on Back', async ({ page }) => {
  await page.goto('/#projects');
  const board = page.locator('#projects');
  const rows = board.locator('button[aria-haspopup="dialog"]');
  await expect(rows).toHaveCount(8);
  const ai = board.getByRole('button', { name: /^AI & backend/i });
  await ai.click();
  await expect(ai).toHaveAttribute('aria-pressed', 'true');
  await expect(rows).toHaveCount(5);
  await expect(rows.filter({ hasText: 'Xiaoming' })).toBeVisible();

  const systems = board.getByRole('button', { name: /^Systems & hardware/i });
  await systems.click();
  await expect(rows).toHaveCount(3);
  const project = board.getByRole('button', { name: /RhythMania/i });
  await project.click();
  await expect(page).toHaveURL(/#project\/rhythmania$/);
  const panel = page.getByRole('dialog', { name: /RhythMania/i });
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.getByRole('img').evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  await page.goBack();
  await expect(panel).toBeHidden();
  await expect(systems).toHaveAttribute('aria-pressed', 'true');
  await expect(project).toBeFocused();
  await board.getByRole('button', { name: /^All/i }).click();
  await expect(rows).toHaveCount(8);
});

test('a direct project link opens its detail and Escape restores the board', async ({ page }) => {
  await page.goto('/#project/xiaoming');
  const dialog = page.getByRole('dialog', { name: /Xiaoming/i });
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText('117');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toBeInViewport();
});

test('both mobile résumé buttons open the bilingual picker with working PDF downloads', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/');
  const picker = page.getByRole('dialog', { name: /résumés/i });
  for (const [section, language] of [['#top', 'EN'], ['#contact', 'ZH']]) {
    const trigger = page.locator(section).getByRole('button', { name: /résumé/i });
    await trigger.click();
    await expect(picker).toBeVisible();
    await expect(picker.getByRole('link')).toHaveCount(2);
    const filename = `Jarrod-Low-Resume-${language}.pdf`;
    const pdf = picker.locator(`a[href="/resumes/${filename}"]`);
    await expect(pdf).toBeInViewport({ ratio: 0.99 });
    const fileReady = page.waitForEvent('download');
    await pdf.click();
    const file = await fileReady;
    expect(file.suggestedFilename()).toBe(filename);
    const bytes = await readFile(await file.path());
    expect(bytes.toString('ascii', 0, 5)).toBe('%PDF-');
    await page.keyboard.press('Escape');
    await expect(picker).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});
