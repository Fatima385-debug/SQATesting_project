# SQA Testing Project – Shady Meadows B&B

## Overview
This project tests the public Shady Meadows B&B application at https://automationintesting.online/ using manual test case design (Phase 1) and Playwright UI automation (Phase 2).

## Tool used
- Playwright Test (JavaScript / Node.js), running on Chromium(Chrome)
- Page Object Model (POM) design
- Excel workbook for manual test cases and execution results

## Deliverables
Deliverable --> Location 
Test cases and execution results (Excel) --> `Manual_Testing/SQA_Manual_Test_Cases.xlsx` 
Automation framework --> `Automation/` 
HTML execution report --> `Automation/reports/html-report/` 

## Test coverage
25 test cases, with IDs identical in the Excel file and in the automated test titles:
- 10 Positive (TC_01 – TC_10)
- 10 Negative (TC_11 – TC_20)
- 5 Boundary Value Analysis (TC_21 – TC_25)

Modules covered: Navigation, Rooms, Booking, Contact and Admin.

## Execution result
Final run on 2026-12-01: **25 passed, 0 failed** (Chromium, 1 worker). Actual Result, Status and Remarks in the Excel file match this run.

## Prerequisites
- Node.js LTS (18 or newer) and npm
- Internet access to reach the public test application
- VS Code (recommended)

## Setup
Open a terminal in the `Automation` folder:
```bash
npm install
npx playwright install chromium
```

## How to run
```bash
npm test                 # run all 25 tests
npm run test:headed      # run with a visible browser
npm run test:ui          # Playwright UI mode
npm run test:report      # open the HTML report after a run
```
Run a single file or use one worker for stable timings:
```bash
npx playwright test tests/contact.spec.js --workers=1
```

## Project folder structure
```text
SQA_Automation_in_Testing_Project/
├── Manual_Testing/
│   └── SQA_Manual_Test_Cases.xlsx   # 25 manual test cases + execution results
├── Automation/
│   ├── tests/          # Test specs by module (navigation, rooms, booking, contact, admin)
│   ├── pages/          # Page Object classes: locators and page actions
│   ├── fixtures/       # Shared Playwright fixtures that create the page objects
│   ├── test-data/      # Valid/invalid input data and dates
│   ├── utils/          # Reusable helper functions
│   ├── config/         # Base URL, timeouts and other settings
│   ├── reports/        # Generated HTML report
│   ├── test-results/   # Failure screenshots, videos and traces (auto-generated)
│   ├── package.json
│   └── playwright.config.js
└── README.md
```

## Notes
1. The demo site is shared and can change or reset. Failures should be inspected (screenshot/trace in `test-results`) before being classified as application defects.
2. The booking form uses a JavaScript date picker (text inputs), not native `input[type="date"]` fields.
3. The contact message field has no label or placeholder, so it is located by id in `ContactPage`.
4. The admin login is served at `/admin`.
5. The contact form validates on the server and shows an alert after submission rather than using HTML `required` attributes.
6. Only synthetic test data is used; no payment details are entered.
