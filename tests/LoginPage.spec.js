import {loginData} from '../testData/loginData.js';
import{LoginPage} from '../pages/LoginPage.js';
import { test, expect } from '@playwright/test';
test('login test', async({page})=>{
    const Login = new LoginPage(page);
    await Login.goToLoginPage();
    await Login.Login(loginData.username, loginData.password);
    await page.waitForTimeout(3000);
    await page.waitForSelector("#nameofuser");
    expect(page.locator("#nameofuser")).toHaveText("Welcome " + loginData.username);
})