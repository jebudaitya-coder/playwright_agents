// spec: specs/eventhub.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication and booking', () => {
  test('Successful login', async ({ page }) => {
    // 1. Navigate to login.
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    // 2-3. Enter valid credentials and submit them.
    await page.getByRole('textbox', { name: 'Email' }).fill('jebudaitya@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Jebu&357@uto');
    await page.getByRole('button', { name: 'Sign In' }).click();

    // 4. Verify successful redirect and authenticated navigation.
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');
    await expect(page.getByText('jebudaitya@gmail.com')).toBeVisible();
    await expect(page.getByTestId('nav-home')).toBeVisible();
    await expect(page.getByTestId('nav-events')).toBeVisible();
    await expect(page.getByTestId('nav-bookings')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Admin' })).toBeVisible();
    await expect(page.getByTestId('logout-btn')).toBeVisible();

    // 5. Reload and verify the session remains valid.
    await page.reload();

    await expect(page).not.toHaveURL(/\/login$/);
    await expect(page.getByText('jebudaitya@gmail.com')).toBeVisible();
    await expect(page.getByTestId('logout-btn')).toBeVisible();
  });
});
