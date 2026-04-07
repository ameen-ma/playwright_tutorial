const { test, expect } = require('@playwright/test');

test('First Playwright test',async function({page})
{
//const context = await browser.newContext();
//const page = await context.newPage();
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
console.log(await page.title());
expect(await page.title()).toBe('OrangeHRM');
await page.locator('input[name="username"]').fill('Admin');
await page.locator('input[name="password"]').fill('admin123');
await page.locator('button[type="submit"]').click();



});