import{chromium,Browser,BrowserContext,Page}from"playwright";

async function run(){
    let browser:Browser=await chromium.launch({headless:false,slowMo:1000});
    let context:BrowserContext=await browser.newContext();
    let page:Page=await context.newPage();

    await page.goto("https://app.vwo.com/login");
    console.log("Title of the page is: "+await page.title());


    //Cleanup reverse order
    await page.close();
    await context.close();
    await browser.close();
}

run();

// Remember:
// playwright → Playwright Library (standalone scripts). hence o/p is no tests found for 2 and 3rd test cases file.
// @playwright/test → Playwright Test Runner (test cases using test() and expect()).