const{Given, When, Then, setDefaultTimeout} = require('@cucumber/cucumber');

setDefaultTimeout(30 * 1000);

Given('Login to the portal with {string} and {string}', async  function (username, password) 
{
        const loginPage = this.poManager.getLoginPage();
        await loginPage.loginUrl();
        await loginPage.validLogin(username, password);
});

When('{string} is added to the cart', async function (productName) 
{
    const dashboardPage = await this.poManager.getDashboardPage();
    await dashboardPage.addItemsToCart(productName);
});

Then('{string} is successfully added to the cart', async function (productName) 
{
    const cartPage = await this.poManager.getCartPage();
    await cartPage.navigateToCart(productName);
});

When('provide valid details {string} and place the order', async function (username) {
    const paymentPage = await this.poManager.getPaymentPage();
    await paymentPage.enterRequiredDetails(username);
});

Then('verify the order details in the orders page', async function () 
{
    const orderPage = await this.poManager.getOrderPage();
    await orderPage.verifyOrderDetails();
});

