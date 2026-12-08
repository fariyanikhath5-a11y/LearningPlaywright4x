# Learning Playwright 4x

A Playwright and TypeScript course workspace. The examples progress from basic tests and browser lifecycle concepts to annotations, locator actions, browser-context configuration, and navigation options.

## Requirements and setup

- Node.js and npm
- Chromium for the browser examples

Install dependencies and the browser:

```bash
npm install
npx playwright install chromium
```

## Examples covered

### Playwright basics — `tests/01_Playwright_Basic/`

- `01_example.spec.ts` uses the built-in `page` fixture, navigates to Playwright's website, and asserts the page title. A commented example demonstrates role-based link and heading locators.
- `02_Multiple_Context.ts` launches Chromium in headed mode, creates separate admin and viewer contexts, opens the VWO login page in each, then closes the contexts and browser. It demonstrates session isolation, not separate logins or role verification.
- `03_Normal_Pw.ts` uses the `Browser`, `BrowserContext`, and `Page` types to demonstrate direct browser setup, navigation, title retrieval, and cleanup in reverse order.
- `04_tta-verify.spec.ts` visits TheTestingAcademy site using the `page` fixture; it is currently a navigation-only example without an assertion.

### Test annotations and grouping — `tests/02_Test_Annotations/`

- `06_TTA_Annotations.spec.ts` demonstrates `test.skip`, `test.only`, `test.fail`, `test.fixme`, `test.slow`, and test metadata such as the configured timeout. It also shows a conditional `fixme` based on the browser.
- `07_TTA_Describe.spec.ts` groups related tests with `test.describe` and includes skipped and fixme examples.

The annotations example currently contains `test.only`, so Playwright focuses on that test during a normal run. Remove `.only` to run the full suite. The configuration also sets `forbidOnly` in CI.

### Codegen-style locator flow — `tests/03_Playwright_Codegen/05_TTA_cart_Codegen.spec.ts`

Demonstrates a login flow with CSS locators, `fill`, `press`, `click`, and `hover`, followed by a visibility assertion. A commented example shows how an invalid-login flow could assert an error message.

### Browser, context, and page — `tests/04_BCP_Browser_BrowserContext_Page/`

- `08_BCP_Example.spec.ts` introduces the browser → context → page hierarchy and reverse-order cleanup.
- `09_TC_TTA_Cart_FullHD_iphone.spec.ts` creates a desktop context with a Full HD viewport, French locale, Paris timezone, and geolocation permission. A second example configures an iPhone-like context with a mobile viewport, user agent, device scale factor, and touch support.

### Locator and navigation commands — `tests/05_Locator_Commands/10_TC_Navigation.spec.ts`

Uses `page.goto` with navigation options including a timeout, `waitUntil`, and a referer.

## Running examples

Run Playwright Test files:

```bash
npx playwright test
```

Run a specific test file, list discovered tests, or launch headed browsers:

```bash
npx playwright test tests/05_Locator_Commands/10_TC_Navigation.spec.ts
npx playwright test --list
npx playwright test --headed
```

The standalone scripts `02_Multiple_Context.ts` and `03_Normal_Pw.ts` do not match Playwright Test's default test-file pattern. Run them with a TypeScript runner such as `tsx`:

```bash
npx tsx tests/01_Playwright_Basic/02_Multiple_Context.ts
npx tsx tests/01_Playwright_Basic/03_Normal_Pw.ts
```

Those scripts launch a headed browser and require a graphical desktop.

## VS Code prompt commands

Use either workspace prompt command to insert the Playwright test scaffold in the active editor:

- `/create-pw <test title>`
- `/create <test title>`

For example, `/create-pw Verify the page loaded` uses that text as the test title. The command replaces selected text, or inserts at the cursor when nothing is selected.

## Test reports

The Playwright configuration uses the HTML reporter. Open the report after a run with:

```bash
npx playwright show-report
```
