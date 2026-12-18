# Playwright Capstone 2

## Test Automation

All Playwright test authoring rules are in [test-automations-patterns.md](test-automations-patterns.md).
YOU MUST read that file before writing or modifying any test file or page object.

The single most important rule: **new and refactored tests MUST use page objects, never raw
`page.*` call chains**. Page object classes belong under `tests/pages/`. One class per file, one
file per page.
