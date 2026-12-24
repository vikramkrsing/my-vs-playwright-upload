const {test, expect} = require('@playwright/test');
const { text } = require('node:stream/consumers');

test.skip('end to end test ', async ({page})=>
    {
        const email = "vikramjpiet@gmail.com";
        const productName = "ZARA COAT 3";
        const product = page.locator(".card-body");
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill(email);
        await page.locator("#userPassword").fill("Test@123456");
        await page.locator(".btn.btn-block.login-btn").click();
        await page.waitForLoadState('networkidle');
        await page.locator(".card-body b").first().waitFor();
     const titles =await page.locator(".card-body b").allTextContents();
       console.log(titles);
       const count =  await product.count();
       for(let i = 0; i <count; ++i)
       {

        if (await product.nth(i).locator("b").textContent() === productName)
        {
            //add the product to card
            await product.nth(i).locator("text = Add To Cart").click();
            break;
        }

       }
      await page.locator("[routerlink*='cart']").click();
      await page.locator("div li").first().waitFor();
      const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
      expect(bool).toBeTruthy();
      await page.locator("text = Checkout").click();
      await page.locator("[placeholder*='Select Country']").pressSequentially("ind", {delay:150});
      const dropdown =  page.locator(".ta-results");
      await dropdown.waitFor();
       const optionsCount = await dropdown.locator("button").count();
       for (let i = 0; i < optionsCount; ++i)
       {
          const text = await dropdown.locator("button").nth(i).textContent();
          if (text === " India")
          {
            await  dropdown.locator("button").nth(i).click();
            break;
          }
       }
         expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
         await page.locator(".action__submit ").click();
         await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order.");
         const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
         console.log(orderId);
        await page.locator("button[routerlink*= 'myorders']").click();
        await page.locator("tbody").waitFor();
       const row = await page.locator("tbody tr");
       for (let i=0; i < await row.count(); ++i)
        {
          const rowOrderID = await row.nth(i).locator("th").textContent();
          if(orderId.includes(rowOrderID))
          {
            await row.nth(i).locator("button").first().click();
            break;
       }
      }
     const orderIdDetails = await page.locator(".col-text").textContent();
     expect(orderId.includes(orderIdDetails)).toBeTruthy();

});