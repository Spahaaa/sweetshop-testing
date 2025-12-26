# Sweet Shop Testing Project

Testing the Sweet Shop website (https://sweetshop.netlify.app/) using Playwright

**Student:** Tarik Spahic  
**ID:** 220302224  
**Course:** SE302 - Software Testing  

## What's in this project?

- 10 manual test cases (in the PDF document)
- 5 automated tests using Playwright
- Page Object Model design (makes tests easier to maintain)

## Project Structure

```
sweetshop-testing/
├── pages/                  # Page objects (represents each page)
│   ├── BasePage.ts        # Common stuff used on all pages
│   ├── SweetsPage.ts      # Products/sweets page
│   ├── LoginPage.ts       # Login form
│   └── BasketPage.ts      # Shopping basket
├── tests/                  # The actual tests
│   ├── navigation.spec.ts # Tests for homepage and navigation
│   ├── login.spec.ts      # Tests for login functionality
│   └── basket.spec.ts     # Tests for shopping cart
└── playwright.config.ts    # Playwright settings
```

## Setup (How to run this on your computer)

### What you need first:
- Node.js installed (version 16 or higher)
- That's it!

### Installation steps:

1. Open terminal/command prompt in this folder

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running the tests

### Run all tests:
```bash
npm test
```

### Run tests and watch them in a browser:
```bash
npm run test:headed
```

### Run tests with UI (cool interactive mode):
```bash
npm run test:ui
```

### Run just one test file:
```bash
npx playwright test tests/navigation.spec.ts
```

## Which tests are automated?

✅ **TC-01** - Homepage loads correctly (navigation.spec.ts)  
✅ **TC-02** - Navigation links work (navigation.spec.ts)  
✅ **TC-03** - Invalid login fails properly (login.spec.ts)  
✅ **TC-05** - Product info displays correctly (navigation.spec.ts)  
✅ **TC-06** - Adding to basket updates counter (basket.spec.ts)  
✅ **TC-09** - Login form validates inputs (login.spec.ts)  

## Test Results

After running tests, Playwright creates an HTML report. Open it with:
```bash
npx playwright show-report
```

## Notes

- Tests use the actual Sweet Shop website at https://sweetshop.netlify.app
- If tests fail, check if the website is working first
- Screenshots are taken automatically when tests fail

---
Created for SE302 Software Testing assignment
