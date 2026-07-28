# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTest.spec.ts >> SauceDemo Login Tests >> Valid user should login successfully
- Location: tests\LoginTest.spec.ts:19:9

# Error details

```
TypeError: received is not iterable
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]: standard_user
      - textbox "Password" [active] [ref=e13]: secret_sauce
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import {
  2  |     test,
  3  |     expect
  4  | } from '@playwright/test';
  5  | 
  6  | import { LoginPage } from '../pages/LoginPage';
  7  | import {users} from '../testData/LoginData';
  8  | 
  9  | test.describe('SauceDemo Login Tests', { tag: '@login' }, () => {
  10 |     let loginPage:any;
  11 | 
  12 |     test.beforeEach(async ({ page }) => {
  13 | 
  14 |         loginPage = new LoginPage(page);
  15 | 
  16 |         await page.goto('https://www.saucedemo.com/')
  17 |     });
  18 | 
  19 |     test(
  20 |         'Valid user should login successfully',
  21 |         async ({ page }) => {
  22 | 
  23 |             loginPage.performLogin(users.validUser.username,users.validUser.password);
> 24 |             expect (page.url).toContain('inventory.html');
     |                               ^ TypeError: received is not iterable
  25 |         }
  26 |     );
  27 | 
  28 |     test(
  29 |         'Locked out user should not login',
  30 |         async ({ page }) => {
  31 | 
  32 |             loginPage.performLogin(users.lockedOutUser.username,users.lockedOutUser.password);
  33 |             loginPage.errorChecking('Epic sadface: Sorry, this user has been locked out.')
  34 |         }
  35 |     );
  36 | 
  37 |     test(
  38 |         'Invalid username should show error',
  39 |         async ({ page }) => {
  40 | 
  41 |             loginPage.performLogin('Invalid',users.validUser.password);
  42 |             loginPage.errorChecking('Epic sadface: Username and password do not match any user in this service')
  43 | 
  44 |         }
  45 |     );
  46 | 
  47 |     test(
  48 |         'Invalid password  should show error',
  49 |         async ({ page }) => {
  50 | 
  51 |             loginPage.performLogin(users.validUser.username,'Invalid');
  52 |             loginPage.errorChecking('Epic sadface: Username and password do not match any user in this service')
  53 |         }
  54 |     );
  55 | 
  56 | 
  57 | })
```