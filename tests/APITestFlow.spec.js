const {test, expect, request} = require('@playwright/test');
const {ApiUtils} = require('./utils/ApiUtils');
const loginPayload = {userEmail: "nstltesting15@gmail.com", userPassword: "Test@123"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}
let loginToken;
let orderId;
test.beforeAll(async () => {
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    loginToken = await apiUtils.getLoginToken();
    console.log(loginToken);
    orderId = await apiUtils.createOrder(orderPayload, loginToken);
    console.log(orderId);
})

test('APITestFlow', async ({page}) => {
        
        await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
        }, loginToken);
        await page.goto("https://rahulshettyacademy.com/client/");
        console.log(await page.title());
        await expect(page).toHaveTitle("Let's Shop");
        console.log(orderId);
        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        await page.locator("tbody tr").filter({hasText: orderId}).getByRole("button", {name: "View"}).click();
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
})