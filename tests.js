const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
    await page.goto('http://127.0.0.1:5500/index.html');
});


//  Test 1: Valid Input
test('Valid flight search', async ({ page }) => {
    await page.fill('#from', 'Hyderabad');
    await page.fill('#to', 'Delhi');
    await page.click('button');

    await expect(page.locator('#result'))
        .toContainText('Flights available');
});


//  Test 2: Empty Input
test('Empty input validation', async ({ page }) => {
    await page.click('button');

    await expect(page.locator('#result'))
        .toContainText('Please fill all fields');
});


//  Test 3: Partial Input
test('Partial input validation', async ({ page }) => {
    await page.fill('#from', 'Hyderabad');
    await page.click('button');

    await expect(page.locator('#result'))
        .toContainText('Please fill all fields');
});


// Test 4: Invalid Data
test('Invalid input handling', async ({ page }) => {
    await page.fill('#from', '123');
    await page.fill('#to', '@@@');
    await page.click('button');

    await expect(page.locator('#result'))
        .toContainText('Invalid input');
});


// Test 5: UI Visibility
test('UI elements visibility', async ({ page }) => {
    await expect(page.locator('#from')).toBeVisible();
    await expect(page.locator('#to')).toBeVisible();
    await expect(page.locator('button')).toBeVisible();
    await expect(page.locator('#result')).toBeVisible();
});