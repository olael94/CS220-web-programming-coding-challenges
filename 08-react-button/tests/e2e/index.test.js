import { expect, test } from '@playwright/test';

// For all tests, we will use the same page
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Button has correct colors in default state', async ({ page }) => {
  // Getting locator by css/xpath
  // see https://playwright.dev/docs/locators#locate-by-css-or-xpath
  const button = await page.locator('button');

  // Test a CSS property
  const { hoverColor } = await button.evaluate((el) => {
    const hoverColor = window.getComputedStyle(el).getPropertyValue('background-color');
    return {
      hoverColor,
    };
  });

  await expect(hoverColor).toBe('rgb(255, 255, 255)');
});

test('Button has correct colors in hover state', async ({ page }) => {
  // Getting locator by css/xpath
  // see https://playwright.dev/docs/locators#locate-by-css-or-xpath
  const button = await page.locator('button');

  // Hover over the heading
  await button.hover();

  // Test a CSS property
  const { hoverColor } = await button.evaluate((el) => {
    const hoverColor = window.getComputedStyle(el).getPropertyValue('background-color');
    return {
      hoverColor,
    };
  });

  await expect(hoverColor).toBe('rgb(242, 242, 247)');
});

test('Button has correct colors in active state', async ({ page }) => {
  // Getting locator by css/xpath
  // see https://playwright.dev/docs/locators#locate-by-css-or-xpath
  const button = await page.locator('button');
  await button.hover();
  await page.mouse.down({
    button: 'left',
  });

  // Hover over the heading
  // Test a CSS property
  const { hoverColor } = await button.evaluate((el) => {
    const hoverColor = window.getComputedStyle(el).getPropertyValue('background-color');
    return {
      hoverColor,
    };
  });

  await expect(hoverColor).toBe('rgb(229, 229, 234)');
});
