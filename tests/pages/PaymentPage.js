const{expect} = require('@playwright/test');

class PaymentPage{


    constructor(page)
    {
        this.page=page;
        this.enterCountryName = page.locator("[placeholder*='Country']");
        this.countryDropdown = page.locator(".ta-results");
        this.populatedUsername = page.locator(".user__name [type='text']");
        this.cvvfield = page.locator("//div[contains(.,'CVV Code')]/following-sibling::input");
        this.cardHolderName = page.locator("//div[contains(.,'Name on Card')]/following-sibling::input");
        this.placeOrder = page.locator(".action__submit");
        this.thankyouOrder = page.locator(".hero-primary");
    }

    async enterRequiredDetails(username)
    {
        await this.enterCountryName.waitFor();
        await this.enterCountryName.pressSequentially("ind", {delay:100});
        await this.countryDropdown.waitFor();
        const optionsCount = await this.countryDropdown.locator("button").count();
        for(let i=0; i<optionsCount; ++i)
        {
            const text = await this.countryDropdown.locator("button").nth(i).textContent();
            if(text.includes("India"))
            {
                await this.countryDropdown.locator("button").nth(i).click();
                break;
            }
        }
        await expect(this.populatedUsername.first()).toContainText(username);
        await this.cvvfield.fill("123");
        await this.cardHolderName.fill("Test");
        await this.placeOrder.click();
        await expect(this.thankyouOrder).toHaveText(" Thankyou for the order. ");

    }

}
module.exports = {PaymentPage};