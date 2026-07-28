import {expect, Locator, Page} from '@playwright/test'

export class CartPage{

    private readonly page:Page;
    private readonly itemName:Locator;
    private readonly checkoutButton:Locator;

    constructor (page:Page){
        this.page=page;
        this.checkoutButton=page.locator('button#checkout');
        this.itemName=page.locator('a#item_4_title_link div');
    }


    async verifyCartItem(itemname:String){
        let text = await this.itemName.innerText();
        expect(text).toContain(itemname);
    }

    async clickCheckoutButton(){
        await this.checkoutButton.click();
    }


    
}