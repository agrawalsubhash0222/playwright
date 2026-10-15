import {test, expect} from '@playwright/test';

test('Verify Login and logout functionlaity', async({page}) => {


    await page.goto('https://practicetestautomation.com/practice-test-login/');
    // await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

    await expect(page).toHaveTitle('Test Login | Practice Test Automation');

    await page.getByRole('textbox', { name: 'Username' }).fill('student');
    await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
    await page.getByRole('button', { name: 'Submit' }).click();

    await expect(page).toHaveTitle('Logged In Successfully | Practice Test Automation');
    await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

    await page.getByRole('link', { name: 'Log out' }).click();

    await expect(page).toHaveTitle('Test Login | Practice Test Automation');
    await expect (page).toHaveURL('https://practicetestautomation.com/practice-test-login/');

    await page.waitForTimeout(5000);
});
