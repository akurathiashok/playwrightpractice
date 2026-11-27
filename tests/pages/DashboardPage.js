const{expect} = require('@playwright/test');
class DashboardPage
{
    constructor(page)
    {
        this.page=page;
        this.cardTitles = page.locator(".card-body b");
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");
        this.checkOut = page.locator("text=Checkout");
    }

    async addItemsToCart(productName)
    {
        const firstProductIs = await this.cardTitles.first().textContent();
        console.log(firstProductIs);
        const allProducts = await this.cardTitles.allTextContents();
        console.log(allProducts);
        const count = await this.products.count();
        let productFound = false;
        for(let i=0; i<count; ++i)
        {
            const productNameIs = await this.products.nth(i).locator("b").textContent();
            if(productNameIs?.toLowerCase().includes(productName.toLowerCase()))
            {
                await this.products.nth(i).locator("text= Add To Cart").click();
                productFound = true;
                break;
            }
        }
        if(!productFound)
        {
            throw new Error(`Product "${productName}" was not found on the dashboard`);
        }
    }
     async navigateToCart(productName)
    {
        await this.cartButton.click();
        await this.page.locator("div li").first().waitFor();
        const bool =await this.page.locator("h3:has-text('"+productName+"')").isVisible();
        expect(bool).toBeTruthy();
        await this.checkOut.click();
    }
}
module.exports = {DashboardPage};