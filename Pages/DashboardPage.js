import { expect } from "@playwright/test";


export class DashboardPage{

    constructor(page){
        this.page = page;
        this.hometext= page.locator('h2:has-text("Home")');
        this.seachRepo = page.locator("#dashboard-repos-filter-left");
        this.menuIcon= page.locator(".prc-Button-ButtonBase-9n-Xk .octicon-three-bars");
        this.repoLink =     
    }

    async validateHomeText(){
        await expect(this.hometext).toBeVisible();
    }

    async validateSearchRepo(){
        await expect(this.seachRepo).toBeVisible();
    }

    async validateMenuIcon(){
        await expect(this.menuIcon).toBeVisible();
    }

    async clickOnRepositories(){
        await this.menuIcon.click();
        await this.repoLink.click();
    }

}