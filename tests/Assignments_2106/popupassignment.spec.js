/*
1. Go to https://the-internet.herokuapp.com/ 
2. Click on the "Multiple Windows" menu option 
3. Click on "Click Here" 
4. Switch to that window and verify that the text on the window is "New Window"
*/

import { test, expect } from "@playwright/test";
test('Handle Multiple Windows', async ({ page, context }) => {
  await page.goto('https://the-internet.herokuapp.com/');
  await page.click('text=Multiple Windows');
  const newWindowPromise = context.waitForEvent('page'); 
  await page.click('text=Click Here')
  const newWindow = await newWindowPromise;
  await expect(newWindow.locator('h3')).toHaveText('New Window');
});