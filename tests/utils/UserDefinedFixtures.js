const base = require('@playwright/test')
const {ApiUtils} = require('./ApiUtils.js')
const {expect, request} = require('@playwright/test')
const loginPayload = {userEmail: "nstltesting15@gmail.com", userPassword: "Test@123"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3"}]}

exports.customtest = base.test.extend
(
{authenticatedPage: async({browser},use)=>
{
            const browserContext = await browser.newContext();
            const page = await browserContext.newPage();
            const userName = page.getByPlaceholder("email@example.com");
            const password = page.getByPlaceholder("enter your passsword");
            const signInBtn = page.getByRole("button", {name: "Login"});
            await page.goto("https://rahulshettyacademy.com/client/");
            console.log(await page.title());
            await expect(page).toHaveTitle("Let's Shop");
            await userName.fill("nstltesting15@gmail.com");
            await password.fill("Test@123");
            await signInBtn.click();
            await use(page);
},

    createAnOrder: async({}, use)=>
    {
    let response = {};
    const apiContext = await request.newContext();
    const apiUtils = new ApiUtils(apiContext, loginPayload);
    response = await apiUtils.createOrder(orderPayload);
    console.log(response);
    await use(response);
    }
}
)

exports.test = exports.customtest