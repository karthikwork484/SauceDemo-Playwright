import {test} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage'
import { HomePage } from '../pages/HomePage';
import {CheckoutPage} from '../pages/CheckoutPage'
import {CartPage} from '../pages/CartPage'
import {CheckoutConfirmationPage} from '../pages/CheckoutConfirmationPage';
import {users} from '../testData/LoginData';


test.describe('SauceDemo Product Purchase',{tag:'@purchase'},()=>{

  
    test('User should successfully purchase one product',async({page})=>{

          // setup
    let loginPage = new LoginPage(page);
    let homePage = new HomePage(page);
    let checkoutPage = new CheckoutPage(page);
    let cartPage = new CartPage(page);
    let checkoutConfirmationPage = new CheckoutConfirmationPage(page);




    await page.goto('https://www.saucedemo.com/')

   await loginPage.performLogin(users.validUser.username,users.validUser.password);


    await homePage.clickAddToCartButton();

    await homePage.verifyAddToCartBadge("1");

    await homePage.clickAddToCartBadge();

    await cartPage.verifyCartItem('Sauce Labs Backpack');

    await cartPage.clickCheckoutButton();

    await checkoutPage.enterInformation('priya','t','627859');

    await checkoutPage.clickFinishButton();

    await checkoutConfirmationPage.verifyConfirmationMsg();

    })

})