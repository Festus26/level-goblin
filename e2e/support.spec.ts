import { expect, test } from '@playwright/test';

test('support is offered at home and after a win, never during a game', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'English' }).click();
  await expect(page.getByRole('link', { name: 'Support' })).toHaveAttribute('href', '/support/');

  await page.getByRole('button', { name: 'One-phone game' }).click();
  await page.getByLabel('Player name').fill('Ada');
  await page.getByLabel('Player name').press('Enter');
  for (let i = 0; i < 8; i++) {
    await page.getByRole('button', { name: 'Winning level -1' }).click();
  }
  await page.getByRole('button', { name: 'Start game' }).click();
  await expect(page.locator('.player-card')).toBeVisible();
  await expect(page.locator('a')).toHaveCount(0);

  await page.getByRole('button', { name: 'Increase Level for Ada' }).click();
  const opened = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Help keep it free' }).click();
  const support = await opened;
  await expect(support.getByRole('heading', { level: 1 })).toHaveText('Support Level Goblin');
  await expect(page.getByRole('dialog', { name: 'Ada wins!' })).toBeVisible();
});

test('the support page links to the tip page, in both languages', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/support/');
  await expect(page).toHaveTitle('Support | Level Goblin');
  await page.getByRole('button', { name: 'English' }).click();
  const tipUrl = 'https://buymeacoffee.com/festus26';
  await expect(page.getByRole('link', { name: 'Buy us a coffee' })).toHaveAttribute('href', tipUrl);
  await page.screenshot({ path: 'test-results/shots/support-en.png', fullPage: true });

  await page.getByRole('button', { name: 'Türkçe' }).click();
  await expect(page.getByRole('link', { name: 'Bize bir kahve ısmarla' })).toHaveAttribute('href', tipUrl);
  await page.screenshot({ path: 'test-results/shots/support-tr.png', fullPage: true });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBe(0);

  await page.getByRole('link', { name: 'Geri' }).click();
  await expect(page.getByRole('heading', { level: 1, name: 'Level Goblin' })).toBeVisible();
  await page.screenshot({ path: 'test-results/shots/home-tr.png', fullPage: true });
});

test('the support page opens with no network after the first visit', async ({ page, context }) => {
  await page.goto('/');
  await expect.poll(() => page.evaluate(() => navigator.serviceWorker.controller !== null)).toBe(true);
  await context.setOffline(true);
  await page.goto('/support/');
  await expect(page).toHaveTitle('Support | Level Goblin');
  await expect(page.locator('a.button.primary')).toBeVisible();
});
