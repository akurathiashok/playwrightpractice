const{expect} = require('@playwright/test');
class CartPage
{
    constructor(page)
    {
        this.page=page;
        this.cartButton = page.locator("[routerlink*='cart']");
        this.checkOut = page.locator("text=Checkout");
    }
     async navigateToCart(productName)
    {
        await this.cartButton.click();
         await expect(this.page.locator("h3").filter({hasText: productName})).toBeVisible();
        await this.checkOut.click();
    }
}
module.exports = {CartPage};