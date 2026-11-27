const{ expect} = require('@playwright/test');
const{customtest} = require("./utils/UserDefinedFixtures.js");

customtest('Custom Fixtures', async({authenticatedPage, createAnOrder})=>
{
            authenticatedPage.goto('https://rahulshettyacademy.com/client/');
            const cardTitles = authenticatedPage.locator(".card-body b");
            const firstProductIs = await cardTitles.first().textContent();
            console.log(firstProductIs);
            await expect(cardTitles.first()).toHaveText("ADIDAS ORIGINAL");
            const allProducts = await cardTitles.allTextContents();
            console.log(allProducts);
            await authenticatedPage.locator("button[routerlink*='myorders']").click();
            await authenticatedPage.locator("tbody").waitFor();
            await expect(authenticatedPage.getByText(createAnOrder.orderId)).toBeVisible();
})