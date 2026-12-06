import {chromium} from 'playwright';
async function multiUserTest() {
    let browser = await chromium.launch({headless:false ,slowMo: 1000});

    //Admin
    let adminContext = await browser.newContext();
    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.vwo.com/login");
    console.log("Admin: on Loginpage");

    //Viewer
    let viewerContext = await browser.newContext();
    let viewerPage = await viewerContext.newPage();
    await viewerPage.goto("https://app.vwo.com/login");
    console.log("Viewer: on Loginpage");

     // Pause 3 seconds so you can see both windows before closing
  await adminPage.waitForTimeout(3000);
    await adminContext.close();
    await viewerContext.close();
    await browser.close();
}
//multiUserTest();
multiUserTest().catch(console.error);
