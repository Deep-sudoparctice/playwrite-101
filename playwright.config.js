// @ts-check
require('dotenv').config();
const { defineConfig } = require('@playwright/test');

// Each project is one browser/OS combo. The "@lambdatest" suffix tells our
// fixture (tests/fixtures.js) to run it on the TestMu AI cloud instead of locally.
module.exports = defineConfig({
  testDir: './tests',
  timeout: 180 * 1000,
  workers: 2, // trial accounts only allow a couple of cloud sessions at once
  expect: { timeout: 10 * 1000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  projects: [
    {
      name: 'chrome:latest:Windows 11@lambdatest',
      use: {},
    },
    {
      name: 'pw-firefox:latest:macOS Sonoma@lambdatest',
      use: {},
    },
    // handy for debugging a test without burning cloud minutes
    {
      name: 'local-chromium',
      use: {},
    },
  ],
});
