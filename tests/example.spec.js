import { test, expect } from '@playwright/test';

test('user is already logged in', async ({ page }) => {
  // Go directly to GitHub homepage
  await page.goto('/');

  // GitHub shows avatar button only when logged in
  //const avatarButton = page.locator('#upload-avatar-link');
  const repo = page.getByRole('link', { name: 'playwright-testscripts' });
  await expect(repo).toBeVisible();

  // Optional: open the menu to make it obvious on video
  await repo.click();

  await expect(page).toHaveURL('https://github.com/karunakaransaranya/playwright-testscripts');
 
});
