// spec: specs/eventhub.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Authentication and booking', () => {
  test('Complete booking for an existing event', async ({ page }) => {
    // 1. Login with the valid account.
    await page.goto('https://eventhub.rahulshettyacademy.com/login');
    await page.getByRole('textbox', { name: 'Email' }).fill('jebudaitya@gmail.com');
    await page.getByRole('textbox', { name: 'Password' }).fill('Jebu&357@uto');
    await page.getByRole('button', { name: 'Sign In' }).click();

    await expect(page.getByText('jebudaitya@gmail.com')).toBeVisible();

    // 2. Open Hollywood Monsoon Night event 284.
    await page.goto('https://eventhub.rahulshettyacademy.com/events/284');

    await expect(page.getByRole('heading', { name: 'Hollywood Monsoon Night — Los Angeles' })).toBeVisible();
    await expect(page.getByText('Saturday, 11 July')).toBeVisible();
    await expect(page.getByText('Los Angeles', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('$2,500', { exact: true }).first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Book Tickets' })).toBeVisible();

    // 3. Leave ticket quantity at 1 and enter customer details.
    await expect(page.getByText('1', { exact: true }).last()).toBeVisible();
    await expect(page.getByRole('button', { name: '−' })).toBeDisabled();
    await expect(page.getByText('$2,500 × 1 ticket')).toBeVisible();
    await expect(page.getByText('Total').locator('..').getByText('$2,500')).toBeVisible();

    await page.getByRole('textbox', { name: 'Full Name*' }).fill('Jebu Aditya');
    await page.getByTestId('customer-email').fill('jebudaitya@gmail.com');
    await page.getByRole('textbox', { name: 'Phone Number*' }).fill('+91 98765 43210');

    await expect(page.getByRole('textbox', { name: 'Full Name*' })).toHaveValue('Jebu Aditya');
    await expect(page.getByTestId('customer-email')).toHaveValue('jebudaitya@gmail.com');
    await expect(page.getByRole('textbox', { name: 'Phone Number*' })).toHaveValue('+91 98765 43210');

    // 4. Confirm booking and verify the confirmation summary.
    await page.getByRole('button', { name: 'Confirm Booking' }).click();

    await expect(page.getByRole('heading', { name: 'Booking Confirmed!' })).toBeVisible();
    await expect(page.getByText('Your tickets are reserved.')).toBeVisible();
    await expect(page.getByText('Jebu Aditya')).toBeVisible();
    await expect(page.getByText('1', { exact: true }).last()).toBeVisible();
    await expect(page.getByText('$2,500', { exact: true }).last()).toBeVisible();
    await expect(page.getByRole('button', { name: 'View My Bookings' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Browse More Events' })).toBeVisible();

    // 5. Open My Bookings and verify the new confirmed booking.
    await page.getByRole('button', { name: 'View My Bookings' }).click();

    await expect(page).toHaveURL('https://eventhub.rahulshettyacademy.com/bookings');
    await expect(page.getByRole('heading', { name: 'My Bookings' })).toBeVisible();

    const eventHeading = page.getByRole('heading', { name: 'Hollywood Monsoon Night — Los Angeles' }).first();
    const bookingCard = eventHeading.locator('xpath=ancestor::div[.//button[normalize-space()="Cancel Booking"]][1]');
    await expect(bookingCard).toContainText('confirmed');
    await expect(bookingCard).toContainText('1 ticket');
    await expect(bookingCard).toContainText('$2,500');
    await expect(bookingCard.getByRole('link', { name: 'View Details' })).toBeVisible();
    await expect(bookingCard.getByRole('button', { name: 'Cancel Booking' })).toBeVisible();

    // 6. Open booking details and verify the confirmation remains visible.
    await bookingCard.getByRole('link', { name: 'View Details' }).click();

    await expect(page).toHaveURL(/\/bookings\/\d+$/);
    await expect(page.getByRole('heading', { name: 'Hollywood Monsoon Night — Los Angeles' })).toBeVisible();
  });
});
