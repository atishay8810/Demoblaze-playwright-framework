import {loginData} from '../testData/loginData.js';
import{LoginPage} from '../pages/LoginPage.js';
import{HomePage} from '../pages/HomePage.js';
import{CartPage} from '../pages/CartPage.js';
import { test, expect } from '@playwright/test';
test('check product in cart', async({page})=>{
     await page.goto("https://www.demoblaze.com/index.html");
        const Login = new LoginPage(page);
        await Login.Login(loginData.username, loginData.password);
        await page.waitForTimeout(3000);

        const Home = new HomePage(page);
        await Home.addProductToCart(loginData.productName);
        await page.waitForTimeout(3000);
        await Home.goToCartPage();

        const Cart = new CartPage(page);
        await page.waitForTimeout(3000);
        const status = await Cart.checkProductInCart(loginData.productName);
        expect(await status).toBe(true);
});