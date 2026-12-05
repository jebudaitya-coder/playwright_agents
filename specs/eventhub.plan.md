# EventHub Test Plan

## Application Overview

Explore and document authentication and event booking flows on the EventHub application. The plan covers invalid credentials, password length validation, successful login, and completing a one-ticket booking for Dilli Diwali Mela.

## Test Scenarios

### 1. Authentication and booking

**Seed:** `tests/seed.spec.ts`

#### 1.1. Invalid username and password login

**File:** `specs/eventhub.plan.md`

**Steps:**
  1. Start from a fresh browser session and navigate to https://eventhub.rahulshettyacademy.com/login.
    - expect: The Sign in to EventHub page is displayed.
    - expect: Email and Password fields and the Sign In button are visible.
  2. Enter Email = invalid@example.com.
    - expect: The Email field contains the entered value.
  3. Enter Password = WrongPassword123!.
    - expect: The Password field contains the entered value and masks it.
  4. Click Sign In.
    - expect: No successful login occurs.
    - expect: A notification containing “Invalid email or password” is displayed.
    - expect: The URL remains https://eventhub.rahulshettyacademy.com/login.
    - expect: The user is not shown navigation items such as Events, My Bookings, or Logout.
  5. Repeat the test with a valid-format unregistered username and a valid known password; then repeat with the valid username and an incorrect password.
    - expect: Both cases are rejected with the same authentication failure behavior and no redirect occurs.
    - expect: No account session or booking page is created.

#### 1.2. Password character length validation

**File:** `specs/eventhub.plan.md`

**Steps:**
  1. From https://eventhub.rahulshettyacademy.com/login, enter Email = jebudaitya@gmail.com.
    - expect: The Email field accepts the valid username value.
  2. Enter Password = 1234 (4 characters) and click Sign In.
    - expect: The login request is not accepted.
    - expect: The inline error “Password must be at least 6 characters” is displayed below the Password field.
    - expect: The user remains on the login page.
  3. Clear the Password field and enter Password = 12345 (5 characters), then click Sign In.
    - expect: The inline 6-character minimum validation remains active.
    - expect: The user is not authenticated.
  4. Clear the Password field and enter Password = 123456 (6 characters).
    - expect: The field accepts exactly 6 characters.
    - expect: The “Password must be at least 6 characters” error should be cleared if validation is implemented correctly.
    - expect: A 6-character value should pass client-side length validation, subject to server authentication; it may then be rejected as an invalid credential with the invalid email/password response.
  5. Clear the Password field and enter Password = Jebu&357@uto (12 characters: Jebu 4 + & 1 + 357 3 + @ 1 + uto 3).
    - expect: The field accepts the full password and masks its display.
    - expect: The password length validation is satisfied.
    - expect: This value proceeds to server authentication and is used in the successful login test.
  6. Enter an empty password and click Sign In.
    - expect: The password is rejected by required-length/required-field validation.
    - expect: The user remains on the login page and no authentication occurs.

#### 1.3. Successful login

**File:** `specs/eventhub.plan.md`

**Steps:**
  1. Start from a fresh browser session and navigate to https://eventhub.rahulshettyacademy.com/login.
    - expect: The login form is displayed.
  2. Enter Username/Email = jebudaitya@gmail.com.
    - expect: The Email field contains jebudaitya@gmail.com.
  3. Enter Password = Jebu&357@uto.
    - expect: The Password field accepts the value and masks it.
  4. Click Sign In.
    - expect: Authentication succeeds.
    - expect: The page redirects to https://eventhub.rahulshettyacademy.com/.
    - expect: The top navigation shows the signed-in user identity jebudaitya@gmail.com.
    - expect: Logout, Events, My Bookings, Home, and Admin controls are available.
  5. Reload the application and verify the session remains valid.
    - expect: The signed-in state or session remains active and the application does not return unexpectedly to the login page.
    - expect: Logout remains available.

#### 1.4. Complete booking for an existing event

**File:** `specs/eventhub.plan.md`

**Steps:**
  1. While signed in, open the Events section or use the featured event Dilli Diwali Mela.
    - expect: An event card for Dilli Diwali Mela is visible.
    - expect: The card identifies it as Festival, Featured, and priced at $300.
    - expect: The card shows the venue and availability.
  2. Click Book Now for Dilli Diwali Mela or navigate to /events/285.
    - expect: The event details page loads.
    - expect: Event name is Dilli Diwali Mela.
    - expect: Date is Tuesday, 20 October.
    - expect: Time is 11:00 am.
    - expect: Venue is Pragati Maidan Exhibition Grounds, Delhi.
    - expect: Price per ticket is $300.
    - expect: The available count is shown as 4 / 10000 seats.
    - expect: A Book Tickets panel is displayed.
  3. Leave ticket quantity at the default 1 ticket.
    - expect: The quantity is 1.
    - expect: The minus control is disabled.
    - expect: The total is $300.
    - expect: The plus control is available until the event maximum of 4 tickets.
  4. Enter Full Name = Jebu Aditya.
    - expect: The Full Name field contains Jebu Aditya.
  5. Enter Email = jebudaitya@gmail.com.
    - expect: The Email field contains jebudaitya@gmail.com.
  6. Enter Phone Number = +91 98765 43210.
    - expect: The Phone Number field contains the entered value.
  7. Verify the summary and click Confirm Booking.
    - expect: The summary shows $300 × 1 ticket and a total of $300.
    - expect: Booking is submitted successfully.
    - expect: A Booking Confirmed! message is displayed with the tickets reserved.
    - expect: A booking reference, customer name, ticket quantity, and total are shown.
    - expect: A View My Bookings button and a Browse More Events button are available.
  8. Click View My Bookings.
    - expect: The URL is https://eventhub.rahulshettyacademy.com/bookings.
    - expect: A confirmed booking card for Dilli Diwali Mela is present.
    - expect: The booking reference starts with D- and the quantity is 1 ticket.
    - expect: The status is confirmed and the total is $300.
    - expect: View Details and Cancel Booking actions are available.
  9. Open View Details for the new booking.
    - expect: The detail page identifies the Dilli Diwali Mela booking and the captured booking reference.
    - expect: Customer and ticket details match the submitted data.
    - expect: The status remains confirmed.
