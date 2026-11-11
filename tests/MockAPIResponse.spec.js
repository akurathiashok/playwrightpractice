const {test, expect, request} = require('@playwright/test');
const {ApiUtils} = require('./utils/ApiUtils');
const loginPayload = {userEmail: "nstltesting15@gmail.com", userPassword: "Test@123"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}
let loginToken;
let orderId;
const fakeResponse = {data:[],message:"No Orders"};
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    loginToken = await apiUtils.getLoginToken();
    console.log(loginToken);
    orderId = await apiUtils.createOrder(orderPayload, loginToken);
    console.log(orderId);
})

test('Mock APIResponse', async ({page}) => {
        
        await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
        }, loginToken);
        await page.goto("https://rahulshettyacademy.com/client/");
        console.log(await page.title());
        await expect(page).toHaveTitle("Let's Shop");
        console.log(orderId);
        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", 
        async route=>
            {
                const resp = page.request.fetch(route.request());
                let body = JSON.stringify(fakeResponse);
                route.fulfill(
                {
                    resp,
                    body,
                });
            });
        await page.locator("button[routerlink*='myorders']").click();
        //await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
        await page.locator(".mt-4").filter({hasText:' You have No Orders to show at this time.'}).isVisible();
})