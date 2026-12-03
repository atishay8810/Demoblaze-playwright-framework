import {loginData} from '../testData/loginData.js';
import{LoginPage} from '../pages/LoginPage.js';
import{HomePage} from '../pages/HomePage.js';
import { test, expect } from '@playwright/test';
test('add product to cart', async({page})=>{
    const Login = new LoginPage(page);
    await Login.goToLoginPage();
    await Login.Login(loginData.username, loginData.password);
    await page.waitForTimeout(3000);
    const Home = new HomePage(page);
    await Home.addProductToCart(loginData.productName);
    await page.waitForTimeout(3000);
    await Home.goToCartPage();
});