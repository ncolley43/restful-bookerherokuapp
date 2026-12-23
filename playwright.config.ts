import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  timeout: 300_000,
  reporter: [
    ['list'],
    // Written to playwright-report/; opens automatically on failure locally, never in CI.
    ['html', { open: process.env.CI ? 'never' : 'on-failure' }],
  ],
});
