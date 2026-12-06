# Learning Playwright 4x

A small Playwright and TypeScript learning project. The examples currently cover a basic Playwright Test check, direct browser automation, isolated browser contexts, and a simple visit to TheTestingAcademy.

## Requirements

- Node.js and npm
- Chromium for the browser examples

## Setup

Install the project dependencies and the Chromium browser:

```bash
npm install
npx playwright install chromium
```

## Examples covered

### 1. A basic Playwright Test — `01_example.spec.ts`

Uses the Playwright Test runner and its built-in `page` fixture to open `https://playwright.dev/`, then checks that the page title contains `Playwright`. The file also has a commented example of locating and clicking the “Get started” link and checking for the Installation heading.

### 2. Multiple browser contexts — `02_Multiple_Context.ts`

Launches Chromium in headed mode with a one-second slow motion, creates separate admin and viewer browser contexts, and opens the VWO login page in each. The contexts demonstrate isolated browser sessions; this example does not log in or verify different account roles. It closes both contexts and the browser afterward.

### 3. Manual browser lifecycle — `03_Normal_Pw.ts`

Shows direct Playwright usage with `chromium`, `Browser`, `BrowserContext`, and `Page`. It launches a browser, creates a context and page, visits the VWO login page, prints its title, and closes the page, context, and browser in reverse order.

### 4. Visiting TheTestingAcademy — `04_tta-verify.spec.ts`

Uses the Playwright Test runner and its `page` fixture to visit `https://sdet.live`. This is currently a navigation example; it does not yet include an assertion.

## Running the examples

Run the test-runner examples:

```bash
npx playwright test
```

Run one test file, or run the tests with a visible browser:

```bash
npx playwright test tests/01_Playwright_Basic/01_example.spec.ts
npx playwright test --headed
```

`02_Multiple_Context.ts` and `03_Normal_Pw.ts` are standalone scripts, not Playwright Test files. They are not collected by `npx playwright test`. To run them directly, use a TypeScript runner such as `tsx`:

```bash
npx tsx tests/01_Playwright_Basic/02_Multiple_Context.ts
npx tsx tests/01_Playwright_Basic/03_Normal_Pw.ts
```

These scripts launch a headed browser, so run them in an environment with a graphical desktop.

## Test reports

The Playwright configuration uses the HTML reporter. After a test run, open the report with:

```bash
npx playwright show-report
```
