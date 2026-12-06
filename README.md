# Playwright Agents

[![Playwright Tests](https://github.com/jebudaitya-coder/playwright_agents/actions/workflows/playwright.yml/badge.svg)](https://github.com/jebudaitya-coder/playwright_agents/actions/workflows/playwright.yml)

Playwright Agents is a Playwright test automation project for the [EventHub practice application](https://eventhub.rahulshettyacademy.com). It demonstrates maintainable browser tests for authentication and booking workflows using TypeScript.

## Features

- Authentication coverage for successful and invalid login attempts
- Password minimum-length validation tests
- End-to-end event booking and booking details verification
- Chromium test execution through Playwright
- HTML reports, screenshots, and traces for failed tests
- GitHub Actions workflow for automated test runs
- Test scenarios documented in `specs/eventhub.plan.md`

## Requirements

- Node.js 20 or later
- npm
- An internet connection to access EventHub
- Chromium (installed by Playwright)

## Installation

```bash
npm ci
npx playwright install --with-deps chromium
```

On a local Windows environment, Playwright browser dependencies are generally installed with `npx playwright install chromium`.

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/eventhub/successful-login.spec.ts
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Project Structure

```text
.
├── .github/
│   └── workflows/       # GitHub Actions test workflows
├── specs/               # Human-readable test plans
├── tests/
│   ├── example.spec.ts  # Playwright documentation examples
│   ├── seed.spec.ts     # Shared test seed placeholder
│   └── eventhub/        # EventHub authentication and booking tests
├── playwright.config.ts # Browser, timeout, reporter, and test settings
└── package.json         # Project dependencies
```

## Configuration

The Playwright configuration in `playwright.config.ts` provides:

- Chromium as the active browser project
- A single test worker
- EventHub as the shared base URL
- A 45-second test timeout and 10-second assertion timeout
- HTML reporting
- Screenshots for failures
- Trace collection on the first retry

## Test Coverage

The EventHub suite covers:

- Invalid email and password combinations
- Password field validation for values shorter than six characters
- Successful login and persistent authenticated navigation
- Booking an existing event
- Verifying confirmation, ticket quantity, total, and booking details

Test plans are available in [`specs/eventhub.plan.md`](specs/eventhub.plan.md).

## Continuous Integration

The `.github/workflows/playwright.yml` workflow runs the suite on pushes and pull requests targeting `main` or `master`. It installs dependencies and Chromium, executes `npx playwright test`, and uploads the HTML report as a build artifact.

## Getting Help

- Review the test plan in [`specs/eventhub.plan.md`](specs/eventhub.plan.md)
- Search existing issues or open a new one: [GitHub Issues](https://github.com/jebudaitya-coder/playwright_agents/issues)
- Consult the official [Playwright documentation](https://playwright.dev/docs/intro)
- Refer to the [EventHub application](https://eventhub.rahulshettyacademy.com)

## Maintainer and Contributing

This project is maintained by **Jebu Aditya** and contributors.

- Repository: [jebudaitya-coder/playwright_agents](https://github.com/jebudaitya-coder/playwright_agents)
- Follow the existing test style and keep assertions scoped and user-focused
- Keep test plans under `specs/` aligned with implemented scenarios
- Run `npx playwright test` before opening a pull request

Contributions should include a clear description of the scenario or fix and any relevant Playwright report artifacts when diagnosing failures.
