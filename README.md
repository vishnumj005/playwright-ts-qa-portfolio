# Playwright TypeScript QA Automation Framework

[![Playwright Tests](https://github.com/vishnumj005/playwright-ts-qa-portfolio/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/vishnumj005/playwright-ts-qa-portfolio/actions/workflows/playwright.yml)

A UI test automation framework built using **Playwright and TypeScript**, following the **Page Object Model (POM)** design pattern.

This project demonstrates reusable test architecture, custom fixtures, cross-browser testing, and Continuous Integration using GitHub Actions.

## Project Overview

The framework automates end-to-end test scenarios for [SauceDemo](https://www.saucedemo.com/).

### Key Features

- Playwright with TypeScript
- Page Object Model (POM)
- Reusable custom fixtures
- Cross-browser testing (Chromium, Firefox, WebKit)
- Stable locators using `getByTestId()`
- Web-first assertions
- Parallel test execution
- HTML test reporting
- Screenshot and trace capture on failures
- GitHub Actions CI integration

## Tech Stack

| Technology | Purpose |
|---|---|
| Playwright | Browser automation |
| TypeScript | Programming language |
| Node.js | Runtime environment |
| GitHub Actions | Continuous Integration |
| HTML Reporter | Test execution reports |

## Project Structure

```text
playwright-ts-qa-portfolio/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   └── fixtures.ts
│
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
│
├── tests/
│   ├── login.spec.ts
│   └── inventory.spec.ts
│
├── playwright.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Prerequisites

Make sure the following are installed:

- Node.js 20 or later
- npm
- Git

## Installation

Clone the repository:

```bash
git clone https://github.com/vishnumj005/playwright-ts-qa-portfolio.git
```

Navigate to the project directory:

```bash
cd playwright-ts-qa-portfolio
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npm run test:ui
```

Run tests in a specific browser:

```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

Run TypeScript validation:

```bash
npm run typecheck
```

## Test Reports

Run `npm test` first, then open the latest HTML report:

```bash
npm run test:report
```

The framework is configured to capture screenshots on test failures and traces on the first retry.

## Cross-Browser Testing

The framework supports the following browser projects:

- Chromium
- Firefox
- WebKit

Tests are configured to run in parallel, with CI-specific retry and worker settings.

## Continuous Integration

GitHub Actions is configured to execute the Playwright test suite automatically on:

- Push to `main` or `master`
- Pull requests targeting `main` or `master`

The workflow installs dependencies, validates TypeScript, installs Playwright browsers, runs tests, and uploads the HTML report as an artifact.

## Framework Design

### Page Object Model

Each application page has a dedicated class containing its locators and reusable actions.

### Custom Fixtures

Custom Playwright fixtures initialize Page Objects and make them available directly inside test cases.

### Test Organization

Test cases are grouped by application functionality to improve readability, maintainability, and test isolation.

## Roadmap

- [x] Login
- [x] Inventory
- [ ] Cart
- [ ] Checkout

## Author

**Vishnu MJ**

QA Automation Engineer | Playwright | TypeScript

GitHub: https://github.com/vishnumj005

---

*This project is created for learning, practicing, and demonstrating UI test automation engineering skills.*