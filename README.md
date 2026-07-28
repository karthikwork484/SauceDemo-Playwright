# Playwright Automation Framework

## Overview

This project is a scalable UI and API automation framework built using **Playwright with TypeScript**. It follows industry best practices including Page Object Model (POM), cross-browser execution, parallel execution, reusable utilities, environment configuration, and reporting.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Page Object Model (POM)
- Playwright Test Runner
- Allure Reports
- Dotenv

## Project Structure

Playwright-Assignment
│
├── pages
├── tests
├── utils
├── fixtures
├── testData
├── reports
├── playwright.config.ts
├── package.json
├── tsconfig.json
├── .env
└── README.md

## Features

### UI Automation

- Login with valid user
- Login with locked user
- Invalid username validation
- Invalid password validation
- Complete purchase flow
- Cross-browser execution
- Parallel execution

### API Automation

- Get Books
- Register API Client
- Create Order
- Get Orders
- Update Order
- Delete Order

## Framework Design

- Page Object Model
- Reusable Base Page
- Centralized Test Data
- Environment Configuration
- Cross Browser Support
- Parallel Execution
- HTML Reports
- Allure Reports
- Screenshot on Failure
- Trace on Failure
- Video Recording

## Installation

Clone Repository

```bash
git clone <repository-url>
```

Install Dependencies

```bash
npm install
```

Install Playwright Browsers

```bash
npx playwright install
```

## Execute Tests

Run All Tests

```bash
npx playwright test
```

Run Login Tests

```bash
npx playwright test tests/LoginTest.spec.ts
```

Run Purchase Tests

```bash
npx playwright test tests/PurchaseTest.spec.ts
```

Run API Tests

```bash
npx playwright test tests/orders.spec.ts
```

Run Chrome

```bash
npx playwright test --project=chromium
```

Run Firefox

```bash
npx playwright test --project=firefox
```

Run Parallel

```bash
npx playwright test --workers=4
```

## Reports

Open HTML Report

```bash
npx playwright show-report
```

Generate Allure Report

```bash
allure generate allure-results --clean -o allure-report
```

Open Allure Report

```bash
allure open allure-report
```

## Environment Configuration

Create a `.env` file.

```
BASE_URL=https://www.saucedemo.com
API_URL=https://simple-books-api.click

STANDARD_USERNAME=standard_user
STANDARD_PASSWORD=secret_sauce

LOCKED_USERNAME=locked_out_user
LOCKED_PASSWORD=secret_sauce

FIRST_NAME=Sathish
LAST_NAME=Kumar
POSTAL_CODE=600001
```

---

## Assignment Coverage

### UI

- Valid Login
- Invalid Login
- Locked User
- Product Purchase
- Checkout
- Order Completion

### API

- GET
- POST
- PATCH
- DELETE

---

## Notes

- The UI automation scenarios execute successfully.
- The API framework is implemented according to the published Simple Books API specification.
- During validation, the public Simple Books API endpoints showed inconsistent authentication behavior (`401 Missing Authorization header` on the legacy host and `403 CloudFront` on the newer host). This appears to be an issue with the public demo service rather than the framework implementation.

---

## Author

**Karthik P**

Senior Automation Testing Assignment

Framework: Playwright + TypeScript