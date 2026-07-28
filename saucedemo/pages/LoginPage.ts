import {expect, Locator, Page} from '@playwright/test'


export class LoginPage{

    private readonly page:Page;
    private readonly username:Locator;
    private readonly password:Locator;
    private readonly loginButton:Locator;
    private readonly error:Locator;

    constructor(page:Page){
        this.page=page;
        this.username=page.locator('input#user-name');
        this.password=page.locator('input#password');
        this.loginButton=page.locator('input#login-button');
        this.error=page.locator('h3[data-test="error"]');
    }

    async performLogin(username:string,password:string){
       await  this.username.fill(username);
       await this.password.fill(password);
       await this.loginButton.click();
       
    }

    async errorChecking(errormsg:string){

        let text = await this.error.textContent();
        expect(text).toContain(errormsg);

    }

}