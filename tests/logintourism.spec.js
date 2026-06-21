import { test, expect } from "@playwright/test";

test("Test 1 - Verify the page title of STC Tourism page", async({page}) => 
{
    await page.goto("https://nichethyself.com/tourism/home.html")
    await expect(page).toHaveTitle('STC Tourism');
    await page.getByPlaceholder('Username').fill('Nilofar');
    await page.getByRole();
    await page.waitForTimeout(10000);
});

