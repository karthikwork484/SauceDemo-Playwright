import {expect, Locator, Page} from '@playwright/test'

export class CheckoutConfirmationPage{
    
    private readonly page:Page;
    private readonly confirmationMsg:Locator;

    constructor(page:Page){
        this.page=page;
        this.confirmationMsg=page.locator('div#checkout_complete_container h2');
    }

    async verifyConfirmationMsg(){
        let text = await this.confirmationMsg.innerText();
        expect(text).toContain('Thank you for your order!');
    }

}