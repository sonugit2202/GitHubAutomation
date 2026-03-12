import {test, expect } from '@playwright/test'

export class IssuePage{

    constructor(page){
        this.page = page;
        this.issueTAB = page.getByRole('link', { name: 'Issues' });
        this.newIssueBtn = page.getByRole('Button', {name : "New issue"});
        this.clickOnDropDownOfRepo = page.locator(".tmp-ml-3").last();
        this.searchRepoTextField = page.getByPlaceHodler("Select repository");  


    }

    async createNewIssue(){

        await this.issueTAB.click();
        
    }

}