# Demoblaze Automation Framework

## Overview

This project is an End-to-End Automation Framework developed using Playwright and JavaScript. The framework follows the Page Object Model (POM) design pattern and automates key functionalities of the Demoblaze website.

---- 

## Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)

---

## Project Structure

PlaywrightPractice/

├── pages/
│   ├── LoginPage.js
│   ├── HomePage.js
│   └── CartPage.js
│
├── tests/
│   ├── Login.spec.js
│   ├── HomePage.spec.js
│   └── CartPage.spec.js
│
├── testData/
│   └── loginData.js
│
├── manualTestCases/
│   ├── LoginTestCases.md
│   ├── ProductTestCases.md
│   └── CartTestCases.md
│
├── playwright.config.js
├── package.json
└── README.md

---

## Framework Features

- Page Object Model (POM)
- Reusable Page Methods
- External Test Data
- Playwright HTML Reports

---

## Automated Test Cases

### TC_01 - Valid Login

Description:
Verify that a registered user can successfully log in using valid credentials.

Expected Result:
User should be logged in successfully and the Welcome message should be displayed.

---

### TC_02 - Add Product To Cart

Description:
Verify that a user can add a product to the cart.

Expected Result:
Selected product should be added successfully.

---

### TC_03 - Verify Product In Cart

Description:
Verify that the added product is present in the cart page.

Expected Result:
Selected product should be visible in the cart.

---

## Test Data

Test data is maintained separately inside the testData folder.

Example:

export const loginData = {
    username: "atishayjainemid@gmail.com",
    password: "atishay123",
    productName: "Samsung galaxy s7"
}

---

## Running All Tests

npx playwright test

---

## Running Individual Tests

Login Test

npx playwright test tests/Login.spec.js --headed

Home Page Test

npx playwright test tests/HomePage.spec.js --headed

Cart Page Test

npx playwright test tests/CartPage.spec.js --headed

---

## Generate HTML Report

npx playwright show-report

---

## Author

Atishay Jain

Playwright Automation Framework using Playwright and JavaScript.