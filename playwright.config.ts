import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env.OFFLINE_PREVIEW_PORT ?? 4173);
const baseURL = 'http://localhost:' + port;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  timeout: 35_000,
  use: {
    baseURL,
    trace: 'retain-on-failure',
    launchOptions: { executablePath: process.env.OFFLINE_CHROMIUM || undefined },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host localhost --port ' + port + ' --strictPort',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
