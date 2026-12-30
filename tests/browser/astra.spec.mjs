import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

const button = (page, name) => page.getByRole('button', { name });
const round = (page, number) => page.locator('.round-switch button').nth(number - 1);
const clock = page => page.locator('.lap-clock');
const slider = page => page.getByRole('slider', { name: 'Replay position' });

test('all five studies share a frame and each links to the corresponding project', async ({ page }) => {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('/');
  await page.getByRole('link', { name: 'View projects' }).click();
  await expect(page.locator('.project-row')).toHaveCount(5);
  const opener = page.locator('.project-row').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  const checkProject = async (name, repo) => {
    await expect(page.getByRole('dialog', { name })).toBeVisible();
    if (!repo) return await expect(page.locator('.detail-link')).toHaveCount(0);
    await expect(page.locator('.detail-link')).toHaveAttribute('href', 'https://github.com/Jaelucard/' + repo);
  };
  await expect(page.locator('.detail-link')).toHaveAttribute('href', 'https://elocareers.com');
  for (const i of [1, 2, 3, 4, 5]) {
    await round(page, i).click();
    await expect(page.locator('.product-example')).toBeVisible();
    await expect(page.locator('.lap-replay')).toHaveCount(0);
  }
  await page.keyboard.press('Escape');
  await expect(opener).toBeFocused();
  const replay = button(page, 'Lap replay');
  await replay.click();
  await button(page, 'Pause replay').click();
  await round(page, 1).click();

  const title = page.locator('.detail-title');
  await page.evaluate(() => document.fonts.ready);
  expect(await title.evaluate(el => el.offsetHeight / parseFloat(getComputedStyle(el).lineHeight))).toBeLessThan(1.2);
  await expect(page.locator('.comparison-verdict')).toContainText('Reject');
  await button(page, 'Keep pedal').press('Enter');
  await expect(page.locator('.comparison-verdict')).toContainText('Pass');
  await slider(page).press('Home');
  await expect(clock(page)).toContainText('00:00.0');
  await button(page, 'Next corner').click();
  const time = await clock(page).innerText();
  expect(time).not.toMatch(/^00:00\.0/);
  await round(page, 2).click();
  await expect(clock(page)).toHaveText(time);
  await checkProject('Grimore');
  await button(page, /Speed ·/).click();
  await expect(page.getByRole('status')).toContainText('Speed note removed');
  await expect(button(page, /Pedal ·/)).toBeDisabled();
  await button(page, 'Undo deletion').click();
  await expect(button(page, /Pedal ·/)).toBeEnabled();
  await button(page, /^Full$/).click();
  await expect(page.locator('.sample-call')).toContainText('kilometres');
  await button(page, 'Write').click();
  await page.getByLabel('Write a radio call').fill('Box, box! 42');
  await expect(page.locator('.language-counts dd')).toHaveText(['3', '2.7', '2', '2']);
  await round(page, 3).click();
  await expect(clock(page)).toHaveText(time);
  await checkProject('Xiaoming', 'todo-agent');
  await button(page, 'Clean').click();
  await expect(page.locator('.check-report')).toContainText(/^0 \//);
  await button(page, 'Stale call').click();
  await button(page, 'Next failure').click();
  await expect(page.locator('.check-fail').first()).toBeVisible();
  await round(page, 5).click();
  await checkProject('tetriSH', 'tetrish');
  await expect(page.locator('.event-log [data-current=true]')).toHaveCount(1);
  const index = Number(await slider(page).inputValue());
  await button(page, 'Frame →').click();
  await expect(slider(page)).toHaveValue(String(index + 1));
  await round(page, 4).click();
  await checkProject('F1 Dashboard', 'F1-Dashboard');
  await expect(page.locator('.lap-map')).toBeVisible();
  await button(page, 'Long').click();
  await expect(page.locator('.light-view svg')).toBeVisible();
  await expect(button(page, 'Long')).toHaveAttribute('aria-pressed', 'true');
  await expect(slider(page)).toHaveValue(String(index + 1));
  await slider(page).press('End');
  await expect(clock(page)).toContainText('01:44.1');
  await button(page, 'Play replay').click();
  await expect.poll(async () => Number(await slider(page).inputValue())).toBeLessThan(100);
  await button(page, 'Pause replay').click();
  await page.keyboard.press('Escape');
  await expect(replay).toBeFocused();
  expect(errors).toEqual([]);
});

test('race print is a real PNG, and leaving print mode restores the paused player', async ({ page }) => {
  await page.goto('/');
  await button(page, 'Lap replay').click();
  await expect(button(page, 'Pause replay')).toBeVisible();
  await button(page, 'Race print').click();
  const downloading = page.waitForEvent('download');
  await page.getByRole('link', { name: /Save PNG/ }).click();
  const download = await downloading;
  const file = await readFile(await download.path());
  expect(file.subarray(1, 4).toString()).toBe('PNG');
  expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([1500, 2000]);
  await round(page, 2).click();
  await round(page, 1).click();
  await expect(button(page, 'Play replay')).toBeVisible();
  await page.getByRole('link', { name: 'Drive your own' }).click();
  await expect(page.locator('#marina-bay')).toBeInViewport();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('failed lap request retries without losing access to project facts', async ({ page }) => {
  let attempts = 0;
  await page.route('**/reference-lap.json', route => {
    if (attempts++ === 0) return route.fulfill({ json: [[99]] });
    return route.continue();
  });
  await page.goto('/');
  await button(page, 'Lap replay').click();
  await expect(page.locator('.detail-description')).toContainText('live timing data');
  await button(page, 'Try again').click();
  await expect(slider(page)).toBeVisible();
  expect(attempts).toBe(2);
});

test('skill links, experience disclosure, contact and navigation remain accessible on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  await button(page, 'Open navigation').press('Enter');
  await page.keyboard.press('Tab');
  await expect(page.locator('#nav-menu a').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(button(page, 'Open navigation')).toBeFocused();
  await button(page, 'TypeScript').click();
  await expect(page.locator('.skill-projects button')).toHaveCount(1);
  const xiaoming = page.locator('.skill-projects').getByRole('button', { name: /Xiaoming/ });
  await xiaoming.click();
  await expect(page.getByRole('dialog', { name: 'Xiaoming' })).toBeVisible();
  for (const i of [3, 4, 5, 1, 2]) {
    await round(page, i).click();
    await expect(page.locator('.product-example')).toBeVisible();
    const overflows = await page.locator('.detail-panel, .lap-replay, .instrument-stage').evaluateAll(elements =>
      elements.filter(el => el.scrollWidth > el.clientWidth + 1).map(el => el.className));
    expect(overflows, 'Panel should fit at round ' + i).toEqual([]);
  }
  await button(page, 'Close details').click();
  await expect(xiaoming).toBeFocused();
  await button(page, 'Networking').click();
  await expect(page.locator('.skill-projects button')).toHaveCount(1);
  await expect(page.locator('.skill-projects button')).toContainText('tetriSH');
  for (const region of ['#skills', 'footer']) {
    const link = page.locator(region).getByRole('link', { name: /Rascasse Productions/i });
    await expect(link).toHaveAttribute('href', '/rascasse/');
    await expect(link).toBeVisible();
  }
  await page.locator('.experience-row').nth(1).click();
  await expect(page.locator('#experience-panel-p2')).toBeVisible();
  await page.locator('.experience-row').nth(2).click();
  await expect(page.locator('#experience-panel-p2')).toBeHidden();
  await expect(page.locator('.contact-btn')).toHaveAttribute('href', 'mailto:workjarrodlow@gmail.com');
});

test.describe('touch navigation and replay', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  test('the replay shortcut puts the playing map and pause control on screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 665 });
    await page.goto('/#top');
    await button(page, 'Lap replay').tap();
    await expect(page.locator('.lap-map')).toBeInViewport({ ratio: .95 });
    await expect(button(page, 'Pause replay')).toBeInViewport({ ratio: 1 });
    await button(page, 'Pause replay').tap();
    await expect(button(page, 'Play replay')).toBeVisible();
  });

  test('menu, seek, playback rate and project switching respond to taps', async ({ page }) => {
    await page.goto('/');
    await button(page, 'Open navigation').tap();
    await page.locator('#nav-menu a[href="#projects"]').tap();
    await expect(page.locator('.project-row').first()).toBeInViewport();
    await page.locator('.project-row').first().tap();
    await expect(page.locator('.product-example')).toBeVisible();
    await button(page, 'Close details').tap();
    await button(page, 'Lap replay').tap();
    await button(page, 'Pause replay').tap();
    const seek = slider(page);
    await seek.tap({ position: { x: 210, y: 25 } });
    expect(Number(await seek.inputValue())).toBeGreaterThan(600);
    await button(page, 'Playback speed').tap();
    await expect(button(page, 'Playback speed')).toHaveText('2×');
    await button(page, 'Play replay').tap();
    await button(page, 'Pause replay').tap();
    const after = await seek.inputValue();
    await round(page, 5).tap();
    await expect(seek).toHaveValue(after);
    await button(page, 'Close details').tap();
    await expect(button(page, 'Lap replay')).toBeInViewport();
  });
});

test('a partial drive can be inspected without storing a trace or changing best lap', async ({ page }) => {
  await page.goto('/#marina-bay');
  await button(page, /Start your lap/).click();
  const canvas = page.locator('canvas');
  await expect(canvas).toBeFocused();
  await page.keyboard.down('w');
  await expect.poll(async () => Number(await page.locator('.mb-speed-line strong').innerText())).toBeGreaterThan(40);
  await page.keyboard.up('w');
  await page.keyboard.press('p');
  await expect(button(page, 'Your replay')).toBeVisible();
  await button(page, 'Replay your run').click();
  const source = page.getByLabel('Recording', { exact: true });
  await expect(source).toHaveValue('partial');
  expect(Number(await slider(page).getAttribute('max'))).toBeLessThan(100);
  await source.selectOption('reference');
  await expect(slider(page)).toHaveAttribute('max', '1042');
  await source.selectOption('partial');
  await expect(page.locator('.mb-session-status')).toHaveAttribute('data-paused', 'true');
  await button(page, 'Close details').click();
  await expect(page.locator('.mb-lap-records dd').first()).toHaveText('--:--.---');
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);
  await page.reload();
  await button(page, 'Lap replay').click();
  await expect(slider(page)).toHaveAttribute('max', '1042');
  await expect(source).toHaveCount(0);
});

test('without JavaScript the core portfolio content and source links remain readable', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 375, height: 812 } });
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.locator('#projects .static-round')).toHaveCount(5);
  await expect(page.locator('#projects .static-round').first()).toContainText('career planning platform');
  await expect(page.locator('#projects .static-round a:visible').filter({ hasText: 'View source' })).toHaveCount(3);
  await expect(page.locator('#skills a[href="/rascasse/"]')).toBeVisible();
  await expect(page.locator('#experience .static-round:visible')).toHaveCount(4);
  await expect(page.locator('#skills').getByText('React', { exact: true })).toBeVisible();
  await expect(page.locator('.contact-mail').first()).toBeVisible();
  await expect(page.locator('.hero-play')).toBeHidden();
  await expect(page.locator('.illustration img')).toHaveAttribute('src', '/assets/cars/f2004-900.webp');
  await expect(page.locator('.car-caption')).toHaveText('2004 FERRARI F2004', { useInnerText: true });
  await expect(page.locator('.car-caption button:visible')).toHaveCount(0);
  await page.close();
});
