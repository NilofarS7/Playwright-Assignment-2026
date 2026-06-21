import { test as base, expect } from '@playwright/test';

//Fixture
const test = base.extend({ loggedInPage: [async ({ browser }, use) => {
const context = await browser.newContext();
const page = await context.newPage();
await page.goto('https://nichethyself.com/tourism/');
await page.getByPlaceholder("Username").fill("stc123");
await page.getByRole('textbox', {name : 'Password'}).fill('12345')
await page.locator('xpath=(//button[@type="submit"])[3]').click();
await page.getByText("  Sign out").click();
await use(page);
await context.close();
}, {scope: 'worker'}]
});


// Actual test
test('Click Customized Tours and select England checkbox', async ({ loggedInPage }) => {
const pageContext = loggedInPage.context();
const newTabPromise = pageContext.waitForEvent('page');
await loggedInPage.getByText('Customized Tours').click();
const newTab = await newTabPromise;
await newTab.getByRole('checkbox',{name : 'England'}).check();
await expect(newTab.getByRole('checkbox',{name : 'England'})).toBeChecked();
});