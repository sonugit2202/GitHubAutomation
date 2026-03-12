import{test } from '@playwright/test';
import { DashboardPage } from '../../Pages/DashboardPage';
import { LoginPage } from '../../Pages/LoginPage';
import UI_Logindata from '../../utils/Logindata.json';

let dashboardPage; 

test.beforeEach(async({page}) =>{

    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.doLogin(
        UI_Logindata.username,
        UI_Logindata.password
    );
    dashboardPage = new DashboardPage(page);
})

test("verify Home Text is visible", async()=>{
    await dashboardPage.validateHomeText();
})

test("verify Search Repo textbox is visible", async()=>{
    await dashboardPage.validateSearchRepo();
})
test("verify Menu Icon is visible", async () => {

    await dashboardPage.validateMenuIcon();

})