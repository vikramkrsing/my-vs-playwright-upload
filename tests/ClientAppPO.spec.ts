 import {test, expect} from '@playwright/test';
 import {customTest} from '../Utils_ts/test-base';
 import{POManager} from '../pageobjects_ts/POManager';


 const dataset = JSON.parse(JSON.stringify(require('../Utils/placeorderTestData.json')));
 for(const data of dataset)
 {

 test(` @web end to end test for ${data.productName}` , async ({page})=>
 {
   const poManager = new POManager(page);
    //js file- Login js, DashboardPage

     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(data.userName,data.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(data.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(data.productName);
    await cartPage.Checkout();

    const ordersReviewPage = poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    let orderId:any;
     orderId = await ordersReviewPage.SubmitAndGetOrderId();
   console.log(orderId);
   await dashboardPage.navigateToOrders();
   const ordersHistoryPage = poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
 });
}

 customTest(`Client App only ` , async ({page, testDataForOrder})=>
 {
   const poManager = new POManager(page);
    //js file- Login js, DashboardPage

     const products = page.locator(".card-body");
     const loginPage = poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(testDataForOrder.userName,testDataForOrder.password);
     const dashboardPage = poManager.getDashboardPage();
     await dashboardPage.searchProductAddCart(testDataForOrder.productName);
     await dashboardPage.navigateToCart();

    const cartPage = poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(testDataForOrder.productName);
    await cartPage.Checkout();

 });
 
 //test file will trigger parallel
 //Individual tests in the fill will run in sequince 