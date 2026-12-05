import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: 'http://localhost:4173', launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {} },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'phone', use: { ...devices['Pixel 7'] } },
  ],
  webServer: { command: 'npx http-server public -p 4173 -c-1 -s', port: 4173, reuseExistingServer: !process.env.CI },
});
