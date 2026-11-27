import {Page, Locator} from '@playwright/test'
export class LoginPage
{
    page: Page;
    username: Locator;
    password: Locator;
    loginButton: Locator;
    constructor(page: any)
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
    async validLogin(userId: string, userPwd: string)
    {
        await this.username.fill(userId);
        await this.password.fill(userPwd);
        await this.loginButton.click();
    }

}