import{test, expect } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { DashboardPage } from '../../Pages/DashboardPage';
import {CreateRepoPage} from '../../Pages/CreateRepoPage';
import UI_Logindata from '../../utils/Logindata.json';

let createRepoPage;
let dashboardPage;
let existingRepoName = "India"
test.beforeEach(async({page})=>{    
    const loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page)
    await loginPage.navigate();
    await loginPage.doLogin(
        UI_Logindata.username,
        UI_Logindata.password
    );
    dashboardPage = new DashboardPage(page);
    createRepoPage = new CreateRepoPage(page);
})



//Create repo without name

test("Create repo without name", async({})=>{
    await dashboardPage.clickOnRepositories();
    await createRepoPage.clickNewRepository();
    await createRepoPage.clickCreateRepositoryWithoutName();
})

//Create Repo name with existing name

test("Create Repo name with existing name", async({})=>{
    await createRepoPage.clickNewRepository();
    await createRepoPage.verifyEnteringExistingRepoName(existingRepoName);
})

//Create Private Repository
test("Create private repository", async({})=>{
     await createRepoPage.clickNewRepository();
     await createRepoPage.choosePrivateVisibilityInsideCreateRepoPage("Sonu1234");

})


//Create repo with valid name

test("Create Repo with valid name", async({})=>{
    const repoName = `repo-${Date.now()}`
    await dashboardPage.clickOnRepositories();
    await createRepoPage.clickNewRepository();
    await createRepoPage.enterRepositoryName(repoName);
    await createRepoPage.clickCreateRepository(repoName);
    await createRepoPage.verifyRepositoryCreated(repoName);



})
