const { test, expect } = require('./fixtures');

const PLAYGROUND = 'https://www.testmuai.com/selenium-playground/';

test('Scenario 2 - drag the "Default value 15" slider to 95', async ({ page }) => {
  const target = 95;

  await page.goto(PLAYGROUND);
  await page.getByRole('link', { name: 'Drag & Drop Sliders' }).click();
  await page.waitForLoadState('networkidle');

  // slider3 is the one that starts at 15
  const slider = page.locator('#slider3 input[type="range"]');
  const output = page.locator('#rangeSuccess');
  await expect(output).toHaveText('15');

  const min = Number(await slider.getAttribute('min')) || 0;
  const max = Number(await slider.getAttribute('max')) || 100;
  const box = await slider.boundingBox();
  if (!box) throw new Error('slider is not visible');

  // work out where 95 sits on the track and drag the thumb there
  const y = box.y + box.height / 2;
  const startX = box.x + box.width * ((15 - min) / (max - min));
  const endX = box.x + box.width * ((target - min) / (max - min));
  await page.mouse.move(startX, y);
  await page.mouse.down();
  await page.mouse.move(endX, y, { steps: 20 });
  await page.mouse.up();

  // thumb width makes the pixel maths a touch off, so nudge with the keyboard if needed
  for (let i = 0; i < 10 && Number(await output.innerText()) !== target; i++) {
    const current = Number(await output.innerText());
    await slider.press(current < target ? 'ArrowRight' : 'ArrowLeft');
  }

  await expect(output).toHaveText(String(target));
});
