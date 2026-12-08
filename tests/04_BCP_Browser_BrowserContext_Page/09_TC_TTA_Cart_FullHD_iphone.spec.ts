import {test,expect} from '@playwright/test';

test('TC with full HD',async({browser})=> {
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'fr-FR',
        timezoneId: 'Europe/Paris',
        geolocation: { latitude: 48.8566, longitude: 2.3522 },
        permissions: ['geolocation'],
});
const page = await context.newPage();
await page.goto('https://app.vwo.com/#login');
await context.close();

});

test('Mobile Context' ,async({browser})=> {
    const iphone ={
        viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 13_2_3 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.0.3 Mobile/15E148 Safari/604.1',
   deviceScaleFactor: 2,
   isMobile: true,
   hasTouch: true,

    } ;

    const context = await browser.newContext(iphone);
    const page = await context.newPage();
    await page.goto('https://app.vwo.com/#login');
    await context.close();
});