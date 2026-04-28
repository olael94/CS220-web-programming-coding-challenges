import { expect, test } from '@playwright/test';

// For all tests, we will use the same page
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

async function extractStyle(previewButton) {
  return await previewButton.evaluate((el) => {
    const style = window.getComputedStyle(el);
    const backgroundColor = style.getPropertyValue('background-color');
    return {
      backgroundColor,
    };
  });
}

test('Dropdown has correct style in hover state', async ({ page }) => {
  // Click on the menu
  const menuButton = await page.locator('button:has-text("Menu")');
  await menuButton.click();

  // Get the Preview button
  const previewButton = await page.locator('button:has-text("Preview")');
  const previewButtonDefaultStyle = await extractStyle(previewButton);
  await previewButton.hover();
  const previewButtonHoverStyle = await extractStyle(previewButton);
  // Get the Delete button
  const deleteButton = await page.locator('button:has-text("Delete")');
  const deleteButtonDefaultStyle = await extractStyle(deleteButton);
  await deleteButton.hover();
  const deleteButtonHoverStyle = await extractStyle(deleteButton);

  await expect(previewButtonDefaultStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(previewButtonHoverStyle.backgroundColor).toBe('rgb(241, 241, 241)');
  await expect(deleteButtonDefaultStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
  await expect(deleteButtonHoverStyle.backgroundColor).toBe('rgb(241, 188, 185)');
});
