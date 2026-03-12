import {test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { baseURL, apiHeaders } from '../../config/apiConfig';
dotenv.config(); 
import TestData from '../../utils/TestData.json' ;
 
 
//User Authentication using bearer token and fetching the user details using github api
test("@API_Verify_current_user_details_API", async({request})=>{
 
    const response = await request.get(`${baseURL}/user`, 
        {
            headers : apiHeaders
        })
    const responseBody = await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
    expect(responseBody.login).toBe(TestData.login);  
    }
)
 
//Get User Repositories using github api and validating the response
 
test("@API_Verify_user_repositories_API", async({request})=>{
 
    const response = await request.get(`${baseURL}/user/repos`, 
        {
            headers : apiHeaders
        });
    const userRepoJson = await response.json();
    console.log(userRepoJson);
    expect(response.status()).toBe(200);
    expect(userRepoJson[0].owner.login).toBe(TestData.login);
    expect(userRepoJson[0].name).toBe(TestData.Repo_name);
 
})
 
 
//Validate Search repo
test("@API_Verify_Search_repository_API", async({request})=>{
 
    const response = await request.get(`${baseURL}/search/repositories?q=APITestingBySonu`, 
        {
            headers :apiHeaders 
        });
    const searchRepoJson = await response.json();
    console.log(searchRepoJson);
    expect(response.status()).toBe(200);
    expect(searchRepoJson.items[0].owner.login).toBe(TestData.login);
    expect(searchRepoJson.items[0].name).toBe(TestData.Repo_name);
 
})
 
//Get User Emails
 
test("@API_Verify_user_email_API", async({request})=>{
 
    const response = await request.get(`${baseURL}user/emails`, 
        {
            headers : apiHeaders
        });
    const userEmailJson = await response.json();
    console.log(userEmailJson);
    expect(response.status()).toBe(200);
    expect(userEmailJson[0].email).toBe(TestData.email);
})


test("@API_Verify_userrepo", async({request})=>{
 
   const response = await request.get(`${baseURL}/search/repositories?q=APITestingBySonu`, 
        {
            headers : apiHeaders
        });
        
    const searchRepoJson = await response.json();
    console.log(searchRepoJson);
    expect(response.status()).toBe(200);
    expect(searchRepoJson.items[0].owner.login).toBe(TestData.login);
    expect(searchRepoJson.items[0].name).toBe(TestData.Repo_name);

})

//Verify test search
test("Search", async({request})=>{
 
    const response = await request.get(`${baseURL}/search/repositories?q=GITHUBAPIAndUI`,
         {
            headers : apiHeaders
        });
    const searchRepoJson = await response.json();
    console.log(searchRepoJson);
    expect(response.status()).toBe(200);
    expect(searchRepoJson.items[0].owner.login).toBe("sonugit2202");
    expect(searchRepoJson.items[0].name).toBe("GITHUBAPIAndUI");
 
});