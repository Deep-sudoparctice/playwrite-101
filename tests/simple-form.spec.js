const { test, expect } = require('./fixtures');

const PLAYGROUND = 'https://www.testmuai.com/selenium-playground/';

test('Scenario 1 - Simple Form Demo shows the typed message', async ({ page }) => {
  const message = 'Welcome to TestMu AI';

  await page.goto(PLAYGROUND);
  await page.getByRole('link', { name: 'Simple Form Demo' }).click();
  await expect(page).toHaveURL(/simple-form-demo/);
  // Next.js page: give it a moment to hydrate so the button handler is attached
  await page.waitForLoadState('networkidle');

  await page.getByPlaceholder('Please enter your Message').fill(message);
  await page.getByRole('button', { name: 'Get Checked Value' }).click();

  // the right-hand panel renders the text inside <p id="message">
  await expect(page.locator('#message')).toHaveText(message);
});
