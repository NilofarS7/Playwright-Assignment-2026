import { test, expect } from '@playwright/test';

test('Verify all JavaScript alerts', async ({ page }) => {

  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // JS Alert
  page.on('dialog', async dialog => {
    expect(dialog.message()).toBe('I am a JS Alert');
    await dialog.accept();

    await page.click('text=Click for JS Alert');
    await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
  });

  // JS Confirm - Cancel
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS Confirm');
    await dialog.dismiss();
 
    await page.click('text=Click for JS Confirm');
    await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
 });

  // JS Prompt
  const promptText = 'Playwright';
  page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('I am a JS prompt');
    await dialog.accept(promptText);
  
    await page.click('text=Click for JS Prompt');
    await expect(page.locator('#result')).toHaveText(`You entered: ${promptText}`);
  });

});