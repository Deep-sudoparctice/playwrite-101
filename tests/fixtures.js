const base = require('@playwright/test');
require('dotenv').config();

const BUILD_NAME = process.env.LT_BUILD || 'Playwright 101 Assignment';

// "chrome:latest:Windows 11@lambdatest" -> { browserName, browserVersion, platform }
function parseProject(projectName) {
  const [browserName, browserVersion, platform] = projectName.split('@')[0].split(':');
  return { browserName, browserVersion, platform };
}

function buildCapabilities(projectName, testName) {
  const { browserName, browserVersion, platform } = parseProject(projectName);
  return {
    browserName,
    browserVersion,
    'LT:Options': {
      platform,
      build: BUILD_NAME,
      name: testName,
      user: process.env.LT_USERNAME,
      accessKey: process.env.LT_ACCESS_KEY,
      // the four things the assignment asks us to keep switched on
      network: true,
      video: true,
      console: true,
      visual: true, // screenshots
      // extra detail, handy when something fails
      terminal: true,
      w3c: true,
      playwrightClientVersion: require('@playwright/test/package.json').version,
    },
  };
}

async function markStatus(page, status, remark) {
  const action = { action: 'setTestStatus', arguments: { status, remark } };
  await page.evaluate(() => {}, `lambdatest_action: ${JSON.stringify(action)}`);
}

exports.test = base.test.extend({
  page: async ({ playwright }, use, testInfo) => {
    const onCloud = testInfo.project.name.endsWith('@lambdatest');

    // local run: plain chromium, no cloud involved
    if (!onCloud) {
      const browser = await playwright.chromium.launch();
      const page = await (await browser.newContext()).newPage();
      await use(page);
      await browser.close();
      return;
    }

    if (!process.env.LT_USERNAME || !process.env.LT_ACCESS_KEY) {
      throw new Error('Set LT_USERNAME and LT_ACCESS_KEY in your .env file first.');
    }

    const caps = buildCapabilities(testInfo.project.name, testInfo.title);
    const wsEndpoint = `wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(caps))}`;

    // every browser (even firefox/webkit) is reached through chromium.connect on TestMu AI
    const browser = await playwright.chromium.connect({ wsEndpoint });
    const context = await browser.newContext();
    const page = await context.newPage();

    await use(page);

    const passed = testInfo.status === testInfo.expectedStatus;
    const remark = passed ? 'Assertions passed' : (testInfo.error?.message || 'Test failed').split('\n')[0];
    await markStatus(page, passed ? 'passed' : 'failed', remark);

    await context.close();
    await browser.close();
  },
});

exports.expect = base.expect;
