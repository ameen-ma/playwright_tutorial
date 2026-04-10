const { test, expect } = require('@playwright/test');

test('First Playwright test',async function({page})
{
//const context = await browser.newContext();
//const page = await context.newPage();
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
console.log(await page.title());
expect(await page.title()).toBe('OrangeHRM');

const password =page.locator('input[name="password"]')
const username = page.locator('input[name="username"]');
await username.fill('Admin');
await password.fill('admin123');
await page.locator('button[type="submit"]').click();
//console.log(await page.locator('div[class="oxd-alert-content oxd-alert-content--error"]').textContent());
//await expect(page.locator('div[class="oxd-alert-content oxd-alert-content--error"]')).toHaveText('Invalid credentials');
//await password.fill('');
//await username.fill('Admin');
//await password.fill('admin1234');
//await page.locator('button[type="submit"]').click();

const recruitement = page.locator('a[href="/web/index.php/recruitment/viewRecruitmentModule"]');
const newRecruitement = page.locator('button[class="oxd-button oxd-button--medium oxd-button--secondary"]');

const firstName= page.locator('input[name="firstName"]');
const lastName = page.locator('input[name="lastName"]');
const email = page.locator('input[placeholder="Type here"]').nth(0);
const contactNo = page.locator('input[placeholder="Type here"]').nth(1);
const saveButton = page.locator('button[type="submit"]');

await recruitement.click();
await newRecruitement.click();
await firstName.fill('Selenium');
await lastName.fill('Testing');
await email.fill('selenium.testing@example.com');
await contactNo.fill('1234567890');
await saveButton.click();





});