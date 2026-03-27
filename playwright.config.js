import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
dotenv.config({ override: true });
import fs from 'fs';


export default defineConfig({
  testDir: './tests',

  use: {
    baseURL: 'https://github.com',
    trace: 'on-first-retry',
  },

  projects: [
 { name: 'setup', testMatch: /.*\.setup\.js/, use: { ...devices['Desktop Chrome'] } },

    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        /* Use saved auth state for all tests (if it exists) */
        storageState: 'auth.json',
      },
      /* Depend on setup project */
      dependencies: ['setup'],
    },

  ],
});