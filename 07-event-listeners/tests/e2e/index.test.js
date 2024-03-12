import { expect, test } from '@playwright/test';

// For all tests, we will use the same page.
test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('Entering a name and clicking Update should display the name on the page', async ({ page }) => {
  // Input value into the input field
  await page.fill('#name-input', 'Adventure Backpack');
  // Click the submit button to trigger the update
  await page.click('#update-name button[type="submit"]');
  // Wait for the update to reflect in the DOM
  await page.waitForSelector('#name .value:has-text("Adventure Backpack")');
  // Assert that the span text has been updated to "Adventure Backpack"
  const nameSpanText = await page.textContent('#name .value');
  expect(nameSpanText).toBe('Adventure Backpack');
});

test('Entering a description and clicking Update should display the description on the page', async ({ page }) => {
  // Input value into the input field
  await page.fill('#description-input', 'A durable backpack for outdoor adventures');
  // Click the submit button to trigger the update
  await page.click('#update-description button[type="submit"]');
  // Wait for the update to reflect in the DOM
  await page.waitForSelector('#description .value:has-text("A durable backpack for outdoor adventures")');
  // Assert that the span text has been updated to the new value
  const nameSpanText = await page.textContent('#description .value');
  expect(nameSpanText).toBe('A durable backpack for outdoor adventures');
});

test('Entering a color and clicking Update should display the color on the page', async ({ page }) => {
  // Input value into the input field
  await page.fill('#color-input', 'Green');
  // Click the submit button to trigger the update
  await page.click('#update-color button[type="submit"]');
  // Wait for the update to reflect in the DOM
  await page.waitForSelector('#color .value:has-text("Green")');
  // Assert that the span text has been updated to the new value
  const nameSpanText = await page.textContent('#color .value');
  expect(nameSpanText).toBe('Green');
});

test('Entering a volume and clicking Update should display the volume on the page', async ({ page }) => {
  // Input value into the input field
  await page.fill('#volume-input', '35L');
  // Click the submit button to trigger the update
  await page.click('#update-volume button[type="submit"]');
  // Wait for the update to reflect in the DOM
  await page.waitForSelector('#volume .value:has-text("35L")');
  // Assert that the span text has been updated to the new value
  const nameSpanText = await page.textContent('#volume .value');
  expect(nameSpanText).toBe('35L');
});
