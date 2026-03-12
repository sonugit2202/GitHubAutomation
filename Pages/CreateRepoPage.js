import{test, expect} from '@playwright/test';

export class CreateRepoPage{

    constructor(page){
        this.page = page;
        // this.newRepoBtn = page.getByText('New repository');
        // this.repoNameInput = page.locator("#repository-name-input");
        // this.createRepoBtn = page.getByText('Create repository');
         this.newRepoBtn = page.getByRole('link', { name: 'New' });
        this.repoNameInput = page.locator("#repository-name-input");
        this.createRepoBtn = page.getByRole('button', { name: 'Create repository' });
        this.errorMessage_RepoName = page.locator("#RepoNameInput-message");
        this.clickOnPublicVisibility =  page.getByRole('button', { name: 'Public' })
        this.publicVisitibilitySelector = page.getByRole('button', { name: 'Public' });
        this.privateVisibilitySelector = page.getByRole('button', { name: 'Private' });
    }
    
    async clickNewRepository(){
        await this.newRepoBtn.click();
    }

    async enterRepositoryName(repoName){
        await this.repoNameInput.fill(repoName);
    }

    async clickCreateRepository(repoName){
    await expect(this.createRepoBtn).toBeEnabled();
            await Promise.all([
                this.page.waitForURL(`**/${repoName}`),
                this.createRepoBtn.click()
                ]);

    }
    async clickCreateRepositoryWithoutName(){
    await  this.createRepoBtn.click();
    await expect(this.errorMessage_RepoName).toBeVisible()
            

    }


    async verifyRepositoryCreated(repoName){
        await expect(this.page).toHaveURL(`**/${repoName}`);
    }

    async verifyEnteringExistingRepoName(existingRepoName){
    await this.repoNameInput.fill(existingRepoName)
    await this.createRepoBtn.click();
    await expect(this.errorMessage_RepoName).toBeVisible();
    await expect(this.errorMessage_RepoName)
        .toContainText(`${existingRepoName} already exists`);
    }

    async choosePrivateVisibilityInsideCreateRepoPage(repoName){
        await this.repoNameInput.fill(repoName);
        await this.clickOnPublicVisibility.click();
        await this.privateVisibilitySelector.click();
        await Promise.all([
        this.page.waitForURL(`**/${repoName}`),
        this.createRepoBtn.click()
    ]);

    }


}