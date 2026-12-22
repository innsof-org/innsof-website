import { defineConfig } from '@playwright/test';

const port = 3100;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  workers: 4,
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://localhost:${port}`, channel: 'chrome' },
  // Tests run against the production build. Run `pnpm build` first.
  webServer: { command: `pnpm start --port ${port}`, port, reuseExistingServer: !process.env.CI },
});
