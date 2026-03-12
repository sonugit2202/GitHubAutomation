import { test } from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import UI_Logindata from '../../utils/Logindata.json';


let loginPage;
//Login before each test case execution
test.beforeEach(async({page})=>{

    loginPage = new LoginPage(page);
    await loginPage.navigate();

})
//Verify Login with Invalid Password
test("Verify Login with invalid password", async () => {

    await loginPage.doLogin(
        UI_Logindata.username,
        UI_Logindata.Invalid_password
    );
    await loginPage.verifyErrorMessage();
}); 

//Login with invalid username
test("Verify Login with invalid username", async()=>{

    await loginPage.doLogin(
        UI_Logindata.Invalid_username,
        UI_Logindata.password
    );

    await loginPage.verifyErrorMessage();
})

//Verify “Forgot Password” link to be present
test("Verify “Forgot Password” link", async()=>{

    await loginPage.verifyForgetPasswordlink();
})
//Verify with correct username and password
test("Login with valid credentials", async()=>{
  
    await loginPage.doLogin(
        UI_Logindata.username, 
        UI_Logindata.password
    );
    await loginPage.verifyLogin();
})

