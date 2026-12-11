# Playwright 101 Assignment

Playwright (JavaScript) tests for the TestMu AI Selenium Playground, run in parallel on two browser/OS combos on the TestMu AI cloud.

## What's covered
| File | Scenario |
|------|----------|
| `tests/simple-form.spec.js` | Simple Form Demo: type a message, check it shows up under "Your Message:" |
| `tests/slider.spec.js` | Drag & Drop Sliders: drag "Default value 15" to 95 |
| `tests/input-form.spec.js` | Input Form Submit: empty submit error, fill form, success message |

Locators used: `getByRole`, `getByPlaceholder`, `getByText`, CSS (`#id`, `input[name=...]`) and attribute selectors.

## Browser / OS combos
Set in `playwright.config.js` (project names follow `browser:version:platform@lambdatest`):
- Chrome latest on Windows 11
- Firefox (`pw-firefox`) latest on macOS Sonoma

Network logs, video, console logs and screenshots are enabled in `tests/fixtures.js`.

## Setup
```
npm install
cp .env.example .env     # then add your TestMu AI username and access key
```

## Run
```
npm test            # both cloud combos in parallel
npm run test:local  # local chromium, no cloud minutes used
npm run report      # open the HTML report
```
Session IDs / videos / logs show up on the TestMu AI Automation dashboard under the build "Playwright 101 Assignment".
