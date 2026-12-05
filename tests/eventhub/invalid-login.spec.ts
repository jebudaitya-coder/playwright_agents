// spec: specs/eventhub.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication and booking', () => {
  test('Invalid username and password login', async ({ page }) => {
    // 1. Start from a fresh browser session and navigate to the login page.
    await page.goto('https://eventhub.rahulshettyacademy.com/login');

    const email = page.getByRole('textbox', { name: 'Email' });
    const password = page.getByRole('textbox', { name: 'Password' });
    const signIn = page.getByRole('button', { name: 'Sign In' });

    await expect(page.getByRole('heading', { name: 'Sign in to EventHub' })).toBeVisible();
    await expect(email).toBeVisible();
    await expect(password).toBeVisible();
    await expect(signIn).toBeVisible();

    // 2-4. Enter invalid credentials and submit them.
    await email.fill('invalid@example.com');
    await expect(email).toHaveValue('invalid@example.com');

    await password.fill('WrongPassword123!');
    await expect(password).toHaveValue('WrongPassword123!');

    await signIn.click();

    await expect(page.getByText('Invalid email or password').first()).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');
    await expect(page.getByRole('button', { name: 'Logout' })).not.toBeVisible();

    // 5. Repeat with an unregistered valid-format username.
    await email.fill('unregistered@example.com');
    await password.fill('Jebu&357@uto');
    await signIn.click();

    await expect(page.getByText('Invalid email or password').first()).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');

    // 5. Repeat with the valid username and an incorrect password.
    await email.fill('jebudaitya@gmail.com');
    await password.fill('WrongPassword123!');
    await signIn.click();

    await expect(page.getByText('Invalid email or password').first()).toBeVisible();
    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/login');
  });
});
