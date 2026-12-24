# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: UIBasicTest.spec.js >>  @web Browser Context-Validating Error login
- Location: tests\UIBasicTest.spec.js:6:2

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('[style*=\'block\']')
Expected substring: "Incorrect"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('[style*=\'block\']') with timeout 5000ms
  - waiting for locator('[style*=\'block\']')

```

```yaml
- link "Free Access to InterviewQues/ResumeAssistance/Material":
  - /url: https://rahulshettyacademy.com/documents-request
- link "🎤 Meet Rahul Shetty in person — QA Career Event, Hyderabad, 30 Jan — Get your pass!":
  - /url: https://rahulshettyacademy.com/hyd-qa-summit
- heading [level=3]:
  - img
- text: "Username:"
- textbox "Username:": vikramjpiet@gmail.com
- text: "Password:"
- textbox "Password:": Learning@830$3mK2
- text: Admin
- radio "Admin" [checked]
- text: User
- radio "User"
- combobox:
  - option "Student" [selected]
  - option "Teacher"
  - option "Consultant"
- checkbox "I Agree to the terms and conditions"
- text: I Agree to the
- link "terms and conditions":
  - /url: "#"
- button "Sign In"
- paragraph: (username is rahulshettyacademy and Password is Learning@830$3mK2)
```

# Test source

```ts
  1  |  const {test, expect} = require('@playwright/test');
  2  | 
  3  | 
  4  | 
  5  |  //test.use({ browserName: 'webkit'});
  6  |  test(' @web Browser Context-Validating Error login', async ({browser})=>
  7  |  {
  8  |    
  9  |       const context = await browser.newContext();
  10 |       const page =  await context.newPage();
  11 |     // page.route('**/*.{jpg,png,jpeg}',route=> route.abort());
  12 |       const userName = page.locator('#username');
  13 |       const signIn = page.locator("#signInBtn");
  14 |       const cardTitles =  page.locator(".card-body a");
  15 |       page.on('request',request=> console.log(request.url()));
  16 |       page.on('response',response=> console.log(response.url(), response.status()));
  17 |       await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  18 |       console.log(await page.title());
  19 |       //css 
  20 |      await userName.type("vikramjpiet@gmail.com");
  21 |      await page.locator("[type='password']").type("Learning@830$3mK2");
  22 |      await signIn.click();
  23 |     console.log(await page.locator("[style*='block']").textContent());
> 24 |     await expect(page.locator("[style*='block']")).toContainText('Incorrect');
     |                                                    ^ Error: expect(locator).toContainText(expected) failed
  25 |     //type - fill
  26 |     await userName.fill("");
  27 |     await userName.fill("rahulshettyacademy");
  28 | //race condition
  29 |     await Promise.all(
  30 |         [
  31 | 
  32 |              page.waitForNavigation(),
  33 |                 signIn.click(),
  34 |         ]
  35 |     );  
  36 |     console.log(await cardTitles.first().textContent());
  37 |    console.log(await cardTitles.nth(1).textContent());
  38 |    const allTitles = await cardTitles.allTextContents();
  39 |    
  40 |    console.log(allTitles);
  41 | 
  42 |  });
  43 |  
  44 | 
  45 |  test('UI Controls', async ({page})=>
  46 |  {
  47 |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  48 |     const userName = page.locator('#username');
  49 |     const signIn = page.locator("#signInBtn");
  50 |     const documentLink = page.locator("[href*='documents-request']");
  51 |     const dropdown = page.locator("select.form-control");
  52 |     await dropdown.selectOption("consult");
  53 |     await page.locator(".radiotextsty").last().click();
  54 |     await page.locator("#okayBtn").click();
  55 |     console.log(await page.locator(".radiotextsty").last().isChecked());
  56 |     await expect(page.locator(".radiotextsty").last()).toBeChecked();
  57 |     await page.locator("#terms").click();
  58 |     await expect( page.locator("#terms")).toBeChecked();
  59 |     await page.locator("#terms").uncheck();
  60 |     expect( await page.locator("#terms").isChecked()).toBeFalsy();
  61 |     await expect(documentLink).toHaveAttribute("class","blinkingText");
  62 |  });
  63 | 
  64 |  
  65 | 
  66 |  test('Child windows hadl', async ({browser})=>
  67 |  {
  68 |     const context = await browser.newContext();
  69 |     const page =  await context.newPage();
  70 |     const userName = page.locator('#username');
  71 |     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  72 |     const documentLink = page.locator("[href*='documents-request']");
  73 | 
  74 |    const [newPage] =await  Promise.all([
  75 | 
  76 |     context.waitForEvent('page'),
  77 |     documentLink.click(),
  78 |     ])
  79 |     
  80 |    const  text = await newPage.locator(".red").textContent();
  81 |     const arrayText = text.split("@")
  82 |     const domain =  arrayText[1].split(" ")[0]
  83 |     console.log(domain);
  84 |     await page.locator("#username").type(domain);
  85 |     console.log(await page.locator("#username").textContent());
  86 | 
  87 | 
  88 |  })
  89 | 
  90 | 
  91 | 
  92 |  
  93 | 
  94 | 
```