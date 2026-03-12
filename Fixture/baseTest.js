import {test as base} from '@playwright/test'
import { LoginPage } from '../Pages/LoginPage'
import Logindata from '../utils/UI_Logindata.json'

export const test = base.extend({

    loggedInPage : async({page}, use) =>
        {
            const loginPage = new LoginPage(page);
            await loginPage.navigate();
            await loginPage.doLogin(Logindata.username, Logindata.passowrd);
            await use(page);
        }
    
})
export { expect } from '@playwright/test';