import {test, expect} from '@playwright/test';

test ('title validation', async ({page}) => {


    await page.goto('https://playwright.dev/');
    addEventListener('load', () => {    });

    await expect (page).toHaveTitle(/rePlaywright/);
})