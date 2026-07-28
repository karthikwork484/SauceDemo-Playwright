import {
    test,
    expect
} from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';
import {users} from '../testData/LoginData';

test.describe('SauceDemo Login Tests', { tag: '@login' }, () => {
    let loginPage:any;

    test.beforeEach(async ({ page }) => {

        loginPage = new LoginPage(page);

        await page.goto('https://www.saucedemo.com/')
    });

    test(
        'Valid user should login successfully',
        async ({ page }) => {

           await loginPage.performLogin(users.validUser.username,users.validUser.password);
            await page.waitForTimeout(6000);
            await expect (page.locator('div.app_logo')).toBeVisible();
        }
    );

    test(
        'Locked out user should not login',
        async ({ page }) => {

           await loginPage.performLogin(users.lockedOutUser.username,users.lockedOutUser.password);
            await page.waitForTimeout(6000);

             await   loginPage.errorChecking('Epic sadface: Sorry, this user has been locked out.')
        }
    );

    test(
        'Invalid username should show error',
        async ({ page }) => {

            await loginPage.performLogin('Invalid',users.validUser.password);
            await page.waitForTimeout(6000); 
           await loginPage.errorChecking('Epic sadface: Username and password do not match any user in this service')

        }
    );

    test(
        'Invalid password  should show error',
        async ({ page }) => {

           await loginPage.performLogin(users.validUser.username,'Invalid');
            await page.waitForTimeout(6000);
           await loginPage.errorChecking('Epic sadface: Username and password do not match any user in this service')
        }
    );


})