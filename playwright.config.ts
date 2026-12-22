import { defineConfig, devices } from '@playwright/test';

// Run `npm run build` first: these tests look at the real built site.
export default defineConfig({
  testDir: 'tests/e2e',
  // Set CHROMIUM_PATH to use a browser that is already installed instead of downloading one.
  use: { baseURL: 'http://localhost:4329', launchOptions: { executablePath: process.env.CHROMIUM_PATH || undefined } },
  webServer: { command: 'npm run preview -- --port 4329', url: 'http://localhost:4329', reuseExistingServer: false },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});
