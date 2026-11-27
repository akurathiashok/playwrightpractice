class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.username=page.locator("#userEmail");
        this.password=page.locator("#userPassword");
        this.loginButton=page.locator("#login")
    }
    async loginUrl()
    {
        await this.page.goto("https://rahulshettyacademy.com/client/");
    }
    async validLogin(userId, userPwd)
    {
        await this.username.fill(userId);
        await this.password.fill(userPwd);
        await this.loginButton.click();
    }

}
 module.exports={LoginPage};