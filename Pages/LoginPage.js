import{expect} from '@playwright/test'

export class LoginPage{

    constructor(page){
        this.page = page;
        this.username = page.locator("#login_field");
        this.password = page.locator("#password");
        this.signInBtn= page.locator("input[value='Sign in']")
        this.dashboardHomeText = page.locator('h2').filter({ hasText: 'Home' })
        this.forgetPasswordLink = page.locator("#forgot-password");
        this.errorMessage = page.locator(".js-flash-alert");
    }

    async navigate(){
        await this.page.goto('/login');
    }

    async doLogin(username, password){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signInBtn.click()
    }

    async verifyLogin(){
        await expect(this.dashboardHomeText).toBeVisible();
    }

    async verifyForgetPasswordlink(){
        await expect(this.forgetPasswordLink).toBeVisible();

    }

    async verifyErrorMessage(){
        await expect(this.errorMessage).toBeVisible();
    }



        
}