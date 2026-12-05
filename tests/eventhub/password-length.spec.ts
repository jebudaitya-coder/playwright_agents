// spec: specs/eventhub.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication and booking', () => {
  test('Password character length validation', async ({ page }) => {
    // 1. Navigate to login and enter the valid email.
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const email = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: 'Password' });
    const signIn = page.getByRole('button', { name: 'Sign In' });

    await email.fill('jebudaitya@gmail.com');
    await expect(email).toHaveValue('jebudaitya@gmail.com');

    // 2. Verify a 4-character password is rejected.
    await password.fill('1234');
    await signIn.click();

    await expect(page.getByText('Password must be at least 6 characters')).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');

    // 3. Verify a 5-character password is also rejected.
    await password.fill('12345');
    await signIn.click();

    await expect(page.getByText('Password must be at least 6 characters')).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');

    // 4. Verify 6 characters passes client-side minimum length validation.
    await password.fill('123456');
    await signIn.click();

    await expect(page.getByText('Password must be at least 6 characters')).not.toBeVisible();

    // 5. Verify the valid-length account password is accepted by the length rule.
    await password.fill('Jebu&357@uto');
    await expect(password).toHaveValue('Jebu&357@uto');
    await signIn.click();

    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/');

    // 6. Logout and verify an empty password is rejected by length/required validation.
    await page.getByTestId('logout-btn').click();

    await email.fill('jebudaitya@gmail.com');
    await password.fill('');
    await signIn.click();

    await expect(password).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');
  });
});
