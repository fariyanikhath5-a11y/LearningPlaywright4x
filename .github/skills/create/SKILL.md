---
name: create
description: Alias for creating a Playwright Test scaffold with a chosen test title.
disable-model-invocation: true
argument-hint: Test title, for example "Verify the page loaded"
---
Create a Playwright test scaffold in the active editor using this exact structure, replacing only the test title with `$ARGUMENTS`:

```ts
import { test, expect} from '@playwright/test';

test('TEST_TITLE', async({page})=>{


});
```

If no title was provided, ask for one. If text is selected, replace only that selection. Otherwise, add the scaffold at the current cursor position without overwriting existing file contents. Escape apostrophes in the title so the generated TypeScript remains valid. Do not add assertions or other test steps unless requested.
