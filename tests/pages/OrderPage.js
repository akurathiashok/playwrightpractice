const{expect} = require('@playwright/test');

class OrderPage
{
    constructor(page)
    {
        this.page=page;
        this.orderId = page.locator(".em-spacer-1 .ng-star-inserted");
        this.myOrders = page.locator("button[routerlink*='myorders']");
        this.ordersList = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.actualOrderId = page.locator(".col-text");
    }

    async verifyOrderDetails()
    {
        this.orderId = await this.orderId.textContent();
        console.log(this.orderId);
        await this.myOrders.click();
        await this.ordersList.waitFor();
        for(let i=0; i<await this.rows.count(); ++i)
        {
            const rowOrderId = await this.rows.nth(i).locator("th").textContent();
            if(this.orderId.includes(rowOrderId))
            {
                await this.rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const actualOrder = await this.actualOrderId.textContent();
        expect(this.orderId.includes(actualOrder)).toBeTruthy();
    }
}
module.exports = {OrderPage};