const {PaymentPage} = require('./PaymentPage');
const {DashboardPage} = require('./DashboardPage');
const {CartPage} = require('./CartPage');
const {LoginPage} = require('./LoginPage');
const {OrderPage} = require('./OrderPage');
class POManager
{
    constructor(page)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.paymentPage = new PaymentPage(this.page);
        this.OrderPage = new OrderPage(this.page);
    }
    getLoginPage()
    {
    return this.loginPage;
    }
    getDashboardPage()
    {
    return this.dashboardPage;
    }
    getCartPage()
    {
        return this.cartPage;
    }
    getPaymentPage()
    {
    return this.paymentPage;
    }
    getOrderPage()
    {
    return this.OrderPage;
    }
}
module.exports = {POManager};