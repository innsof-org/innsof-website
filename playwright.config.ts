import { defineConfig } from '@playwright/test';

const port = 3100;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // GitHub's machines are small. More at once makes the slow pages run out of time.
  workers: process.env.CI ? 2 : 4,
  forbidOnly: !!process.env.CI,
  use: { baseURL: `http://localhost:${port}`, channel: 'chrome' },
  // Tests run against the production build. Run `pnpm build` first.
  webServer: [
    { command: 'node tests/e2e/fake-email.mjs', port: 3101, reuseExistingServer: !process.env.CI },
    {
      command: `pnpm start --port ${port}`,
      port,
      reuseExistingServer: !process.env.CI,
      // Enquiries go to the fake email service above, never to a real one.
      env: {
        RESEND_API_URL: 'http://localhost:3101',
        RESEND_API_KEY: 'not-a-real-key',
        ENQUIRIES_FROM: 'website@example.com',
        ENQUIRIES_TO: 'sales@example.com',
        APPLICATIONS_TO: 'jobs@example.com',
      },
    },
  ],
});
