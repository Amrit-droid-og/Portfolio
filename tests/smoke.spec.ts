import { expect, test } from '@playwright/test';

test('Editorial is incognito default', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'editorial');
});

test('Theme persists', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Change theme/ }).click();
  await page.getByRole('menuitemradio', { name: /Midnight/ }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'midnight');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'midnight');
});

test('Resume route', async ({ page }) => {
  const response = await page.goto('/resume');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Amrit Prasad Panda');
  expect(await page.locator('body').innerText()).not.toContain('[PLACEHOLDER');
});

test('Command palette: Ctrl+K opens, Escape closes, focus restored', async ({ page }) => {
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Open command palette' }).first();
  await trigger.focus();
  await page.keyboard.press('Control+K');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('No console errors on homepage', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  expect(errors, errors.join('\n')).toEqual([]);
});
