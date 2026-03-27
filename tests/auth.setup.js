import { test as setup, expect } from '@playwright/test';
import * as OTPAuth from 'otpauth';

setup('github auth setup with MFA', async ({ page }) => {
  if (!process.env.GITHUB_USER ||
      !process.env.GITHUB_PASS ||
      !process.env.GITHUB_MFA_SECRET) {
    throw new Error('Required environment variables are missing');
  }

  const username = process.env.GITHUB_USER;
  const password = process.env.GITHUB_PASS;
  const mfaSecret = process.env.GITHUB_MFA_SECRET.trim();

  // Step 1: Go to GitHub login
  await page.goto('https://github.com/login');

  // Step 2: Enter username and password
  await page.locator('#login_field').fill(username);
  await page.locator('#password').fill(password);
  await page.locator('input[type="submit"]').click();

  // Step 3: Wait for the OTP input to appear
  const otpInput = page.locator('#app_totp');
  await otpInput.waitFor({ state: 'visible', timeout: 30000 });

  // Step 4: Generate OTP and enter it
  const totp = new OTPAuth.TOTP({
    issuer: 'GitHub',
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(mfaSecret),
  });

  const code = totp.generate();

  // Step 5: Type OTP using keyboard (GitHub auto-submits after 6 digits)
  await otpInput.click();
  await page.keyboard.type(code, { delay: 50 });

  // Step 6: Wait for navigation away from 2FA page
  await page.waitForURL(/github\.com\/(?!sessions)/, { timeout: 30000 });

  // Step 7: Save authenticated session
  await page.context().storageState({ path: 'auth.json' });
});