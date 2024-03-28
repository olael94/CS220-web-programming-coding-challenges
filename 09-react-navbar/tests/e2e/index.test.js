import { expect, test } from '@playwright/test';

// For all tests, we will use the same page
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('li has correct style during interactions', async ({ page }) => {
  // Get the first link on the page
  const homeLink = await page.locator('a:has-text("Home")');

  // Hover over the heading
  await homeLink.hover();

  // Test a CSS property
  const { hoverTextDecoration } = await homeLink.evaluate((el) => {
    const style = window.getComputedStyle(el);
    const hoverTextDecoration = style.getPropertyValue('text-decoration');
    return {
      hoverTextDecoration,
    };
  });

  await page.mouse.down({
    button: 'left',
  });

  const { activeTextDecoration, activeTextColor } = await homeLink.evaluate((el) => {
    const style = window.getComputedStyle(el);
    const activeTextDecoration = style.getPropertyValue('text-decoration');
    const activeTextColor = style.getPropertyValue('color');
    return {
      activeTextDecoration,
      activeTextColor,
    };
  });

  await expect(hoverTextDecoration).toBe('underline solid rgb(56, 189, 248)');
  await expect(activeTextDecoration).toBe('none solid rgb(56, 189, 248)');
  await expect(activeTextColor).toBe('rgb(56, 189, 248)');
});
