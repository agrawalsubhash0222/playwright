import {test, expect} from '@playwright/test';

test ('Scripts', async ({page}) => {

    await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

    await page.locator('[name="country"]').selectOption({label: 'India'});

    await page.waitForTimeout(5000);
})