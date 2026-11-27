const {Given, Then, setDefaultTimeout} = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');
setDefaultTimeout(30 * 1000);
Given('Login to the client portal with {string} and {string}',async  function (username, passWord) {
      await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
      console.log(await this.page.title());
      await expect(this.page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
      await this.page.locator("#username").fill(username);
      await this.page.locator("#password").fill(passWord);
      await this.page.locator("#signInBtn").click();
      
});

Then('verify the error message displayed', async function () {
  const errorMsg = await this.page.locator("[style*='block']").textContent();
  console.log(errorMsg);
  await expect(this.page.locator("[style*='block']")).toContainText("password");
});