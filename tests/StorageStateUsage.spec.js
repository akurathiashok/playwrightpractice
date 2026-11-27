const {test, expect} = require("@playwright/test");
let webContext;
test.beforeAll(async ({browser})=>
{
        const context = await browser.newContext();
        const page = await context.newPage();
        const userName = page.getByPlaceholder("email@example.com");
        const password = page.getByPlaceholder("enter your passsword");
        const signInBtn = page.getByRole("button", {name: "Login"});
        await page.goto("https://rahulshettyacademy.com/client/");
        console.log(await page.title());
        await expect(page).toHaveTitle("Let's Shop");
        await userName.fill("nstltesting15@gmail.com");
        await password.fill("Test@123");
        await signInBtn.click();
        await expect(page.locator(".card-body b").first()).toBeVisible();
        await context.storageState({ path: "state.json" });
        webContext =await browser.newContext({storageState:'state.json'});
})

test('@Web Storage State Usage', async()=>
{
        const page = await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/");
        const cardTitles = page.locator(".card-body b");
        const firstProductIs = await cardTitles.first().textContent();
        console.log(firstProductIs);
        await expect(cardTitles.first()).toHaveText("ADIDAS ORIGINAL");
        const allProducts = await cardTitles.allTextContents();
        console.log(allProducts);
})
