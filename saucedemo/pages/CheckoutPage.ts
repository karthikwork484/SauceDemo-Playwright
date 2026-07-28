import {Locator, Page} from '@playwright/test'

export  class CheckoutPage{

    private readonly page:Page;
    private readonly firstname:Locator;
    private readonly lastName:Locator;
    private readonly postalCode:Locator;
    private readonly continueButton:Locator;
    private readonly finishButton:Locator;

    constructor(page:Page){
        this.page=page;
        this.firstname=page.locator('input#first-name');
        this.lastName=page.locator('input#last-name');
        this.postalCode=page.locator('input#postal-code');
        this.continueButton=page.locator('input#continue');
        this.finishButton=page.locator('button#finish');
    }

    async enterInformation(firstname:string,lastname:string,postalCode:string){
        await this.firstname.fill(firstname);
        await this.lastName.fill(lastname);
        await this.postalCode.fill(postalCode);
        await this.continueButton.click();
    }


    async clickFinishButton(){
        await this.finishButton.click();
    }

}