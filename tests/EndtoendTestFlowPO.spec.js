const {test} = require("@playwright/test");
const {POManager} = require('./pages/POManager');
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
        const cartPage = poManager.getCartPage();
        const paymentPage = poManager.getPaymentPage();
        const orderPage = poManager.getOrderPage();
        await loginPage.loginUrl();
        await loginPage.validLogin(data.username, data.password);
        await dashboardPage.addItemsToCart(data.productname);
        await cartPage.navigateToCart(data.productname);
        await paymentPage.enterRequiredDetails(data.username);
        await orderPage.verifyOrderDetails();
});
}