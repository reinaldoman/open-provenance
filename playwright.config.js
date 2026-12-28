import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  testMatch: '**/*.e2e.js',
  use: { baseURL: 'http://127.0.0.1:3100' },
  webServer: {
    command: 'node src/api/server.js',
    port: 3100,
    reuseExistingServer: !process.env.CI,
    env: { PORT: '3100', TOKEN: 'e2e-token' }
  }
});
