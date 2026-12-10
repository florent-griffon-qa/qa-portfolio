import { test, expect } from '../fixtures/base.fixture';

test('home page exposes its observed primary heading', async ({ examplePage, page }) => {
  await test.step('Open the home page', async () => {
    await examplePage.goto();
  });

  // Replace the expected name after observing the target application's DOM.
  await test.step('Check the primary heading', async () => {
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });
});
