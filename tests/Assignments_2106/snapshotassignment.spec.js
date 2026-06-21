/* Assignment 1 -
1. Visit the URL - https://nichethyself.com/tourism/home.html 
2. Verify the page using snapshot assert */

import { test, expect } from '@playwright/test';

test('Verify homepage using snapshot assertion', async ({ page }) => {
  await page.goto('https://nichethyself.com/tourism/home.html');
  await expect(page).toHaveScreenshot('homepage.png');
});


/* Assignment 2 - 
1. Visit the URL - https://nichethyself.com/tourism/home.html 
2. Click on "Customized Tours"
3. Verify the page using snapshort assert
4. Now change the dropdown value to "Home Stay" and verify the snapshot
5. Mask few fields and see if that masking is reflected in baseline screenshot */


test.only('Customized Tours snapshot validation', async ({ page, context }) => {
await page.goto('https://nichethyself.com/tourism/home.html');
const newWindowPromise = context.waitForEvent('page');

await page.getByText('Customized Tours').click();
const newWindow = await newWindowPromise;
await newWindow.waitForLoadState();
await expect(newWindow).toHaveScreenshot('customized-tours-default.png', {fullPage: true});
await newWindow.locator('#days').selectOption('Home Stay');
await newWindow.waitForTimeout(2000);
await expect(newWindow).toHaveScreenshot('customized-tours-homestay.png', {fullPage: true});

await expect(newWindow).toHaveScreenshot('customized-tours-masked.png', {fullPage: true,
    mask: [
      newWindow.locator('h4'),
      newWindow.locator('h3')
    ]
  });
});
