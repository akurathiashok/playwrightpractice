import {test, expect} from '@playwright/test';
import {POManager} from './pagesmod/POManager';
const testdata = JSON.parse(JSON.stringify(require('./utils/usercreds.json')));
for(const data of testdata)
{
test(`@Web End to End Test Flow for the product called ${data.productname}`, async({browser})=>
{
        const browserContext = await browser.newContext();
        const page = await browserContext.newPage();
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();
        await loginPage.loginUrl();
        await loginPage.validLogin(data.username, data.password);
        await dashboardPage.addItemsToCart(data.productname);
        await dashboardPage.navigateToCart(data.productname);
        await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for(let i=0; i<optionsCount; ++i)
        {
            let text:any;
            text = await dropdown.locator("button").nth(i).textContent();
            if(text.includes("India"))
            {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }
        await expect(page.locator(".user__name [type='text']").first()).toHaveText(data.username);
        await page.locator("//div[contains(.,'CVV Code')]/following-sibling::input").fill("123");
        await page.locator("//div[contains(.,'Name on Card')]/following-sibling::input").fill("Test");
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        let orderId:any;
        orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);
        const orderIdTrimmed = orderId.split("|")[1].trim();
        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = page.locator("tbody tr");
        for(let i=0; i<await rows.count(); ++i)
        {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if(orderId.includes(rowOrderId))
            {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
    }
);
}