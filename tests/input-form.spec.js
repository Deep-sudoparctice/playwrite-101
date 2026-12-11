const { test, expect } = require('./fixtures');

const PLAYGROUND = 'https://www.testmuai.com/selenium-playground/';

test('Scenario 3 - Input Form Submit validation and success', async ({ page }) => {
  await page.goto(PLAYGROUND);
  await page.getByRole('link', { name: 'Input Form Submit' }).click();
  await page.waitForLoadState('networkidle');

  // there's a hidden "Contact Us" popup with similar ids, so stay inside the real form
  const form = page.locator('#seleniumform');

  // 1. submit empty -> browser's required-field message pops up on the first empty field
  await form.getByRole('button', { name: 'Submit' }).click();
  const nameField = form.locator('#name');
  const validationMsg = await nameField.evaluate((el) => el.validationMessage);
  expect(validationMsg).toContain('Please fill');

  // 2. fill everything in
  await nameField.fill('Deep Patel');
  await form.getByPlaceholder('Email', { exact: true }).fill('deep.patel@example.com');
  await form.getByPlaceholder('Password').fill('Test@12345');
  await form.locator('input[name="company"]').fill('Forge');
  await form.locator('input[name="website"]').fill('https://example.com');
  await form.locator('select[name="country"]').selectOption({ label: 'United States' });
  await form.locator('input[name="city"]').fill('New York');
  await form.getByPlaceholder('Address 1').fill('123 Main Street');
  await form.getByPlaceholder('Address 2').fill('Suite 4');
  await form.getByPlaceholder('State').fill('New York');
  await form.getByPlaceholder('Zip code').fill('10001');

  await form.getByRole('button', { name: 'Submit' }).click();

  // 3. success banner
  await expect(
    page.getByText('Thanks for contacting us, we will get back to you shortly.')
  ).toBeVisible();
});
