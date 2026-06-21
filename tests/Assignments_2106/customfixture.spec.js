import { test as base, expect } from '@playwright/test';

//Fixture
const test = base.extend({ loggedInPage: async ({ page }, use) => {
await page.goto('https://nichethyself.com/tourism/');
await page.getByPlaceholder("Username").fill("stc123");
await page.getByRole('textbox', {name : 'Password'}).fill('12345')
await page.locator('xpath=(//button[@type="submit"])[3]').click();
await page.getByText("  Sign out").click();
await use(page);
}
});


// Actual test
test('Click Customized Tours and select England checkbox', async ({ loggedInPage, context }) => {
const newTabPromise = context.waitForEvent('page');
await loggedInPage.getByText('Customized Tours').click();
const newTab = await newTabPromise;
await newTab.getByRole('checkbox',{name : 'England'}).check();
await expect(newTab.getByRole('checkbox',{name : 'England'})).toBeChecked();
});