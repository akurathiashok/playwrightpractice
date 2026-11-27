import {expect, Page, Locator} from '@playwright/test';

export class DashboardPage
{
    page: Page;
    cardTitles: Locator;
    products: Locator;
    cartButton: Locator;
    checkOut: Locator;
    constructor(page: any)
    {
        this.page=page;
        this.cardTitles = page.locator(".card-body b");
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");
        this.checkOut = page.locator("text=Checkout");
    }

    async addItemsToCart(productName: string)
    {
        const firstProductIs = await this.cardTitles.first().textContent();
        console.log(firstProductIs);
        const allProducts = await this.cardTitles.allTextContents();
        console.log(allProducts);
        const count = await this.products.count();
        for(let i=0; i<count; ++i)
        {
            let productNameIs: string;
            productNameIs = (await this.products.nth(i).locator("b").textContent()) ?? "";
            if(productNameIs.includes(productName))
            {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
                
    }
     async navigateToCart(productName: string)
    {
        await this.cartButton.click();
        await this.page.locator("div li").first().waitFor();
        const bool =await this.page.locator("h3:has-text('"+productName+"')").isVisible();
        expect(bool).toBeTruthy();
        await this.checkOut.click();
    }
}