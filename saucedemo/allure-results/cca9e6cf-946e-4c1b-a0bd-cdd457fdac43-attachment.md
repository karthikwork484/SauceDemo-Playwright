# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginTest.spec.ts >> SauceDemo Login Tests >> Invalid password  should show error
- Location: tests\LoginTest.spec.ts:49:9

# Error details

```
Error: locator.textContent: Test ended.
Call log:
  - waiting for locator('h3[data-test="error"]')

```

# Test source

```ts
  1  | import {expect, Locator, Page} from '@playwright/test'
  2  | 
  3  | 
  4  | export class LoginPage{
  5  | 
  6  |     private readonly page:Page;
  7  |     private readonly username:Locator;
  8  |     private readonly password:Locator;
  9  |     private readonly loginButton:Locator;
  10 |     private readonly error:Locator;
  11 | 
  12 |     constructor(page:Page){
  13 |         this.page=page;
  14 |         this.username=page.locator('input#user-name');
  15 |         this.password=page.locator('input#password');
  16 |         this.loginButton=page.locator('input#login-button');
  17 |         this.error=page.locator('h3[data-test="error"]');
  18 |     }
  19 | 
  20 |     async performLogin(username:string,password:string){
  21 |        await  this.username.fill(username);
  22 |        await this.password.fill(password);
  23 |        await this.loginButton.click();
  24 |         await this.page.waitForTimeout(3000);
  25 |     }
  26 | 
  27 |     async errorChecking(errormsg:string){
  28 | 
> 29 |         let text = await this.error.textContent();
     |                                     ^ Error: locator.textContent: Test ended.
  30 |          await this.page.waitForTimeout(3000);
  31 |         expect(text).toContain(errormsg);
  32 | 
  33 |     }
  34 | 
  35 | }
```