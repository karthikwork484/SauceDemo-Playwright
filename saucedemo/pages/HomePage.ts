import {expect, Locator, Page} from '@playwright/test'

export class HomePage{

    private  readonly page:Page;
    private readonly addtoCartButton :Locator;
    private readonly addToCartBadge:Locator;

    constructor(page:Page){
        this.page=page;
        this.addtoCartButton=page.locator('button#add-to-cart-sauce-labs-backpack');
        this.addToCartBadge=page.locator('span.shopping_cart_badge');
    }

    async clickAddToCartButton(){
        await this.addtoCartButton.click();
    }

    async verifyAddToCartBadge(itemvalue:string){
        let text= await this.addToCartBadge.innerText();
        expect(text).toContain(itemvalue);
    }

    async clickAddToCartBadge(){
        await this.addToCartBadge.click();
    }

}