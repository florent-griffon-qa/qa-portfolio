---
name: playwright
description: Design and implement maintainable Playwright tests, fixtures and Page Objects from observed application behaviour and approved acceptance criteria.
---

# Playwright QA skill

Use for browser-test strategy, specs, fixtures, Page Objects, debugging and traceability.

## Before implementation

- Read repository instructions, Playwright config, relevant fixtures and existing tests.
- Read the linked acceptance criteria and identify the observable outcome for each scenario.
- Inspect the real DOM/ARIA snapshot before choosing locators. If unavailable, request or capture
  it; do not infer selectors from a mockup or field name.
- Identify environment, permissions, test-data ownership and safe cleanup.
- Report blocking ambiguity before coding; do not create expected behaviour.

## Implementation rules

- Keep timeouts, retries, workers and reporters centralized in the Playwright config.
- Prefer accessible role/name and label locators; use stable test IDs if the application supports
  them. Avoid brittle positional selectors.
- Keep screen mechanics in focused Page Objects; keep scenario intent and assertions in specs.
- Give every important user action a named `test.step()` and assert its visible or persisted
  result.
- Make tests independent and deterministic. Create their own data and clean up safely in `finally`
  when cleanup is valid.
- Never use fixed sleeps to cover uncertainty. Wait for a meaningful UI or network condition.
- Avoid putting secrets or personal data into test names, annotations, artifacts and screenshots.
- Link each automated test to its Jira story and Zephyr case when those keys exist.

## Review and report

Report the changed paths, criteria covered, commands and actual run outcomes. Separate unrun tests
from passing tests. Record known gaps and flaky/environment-dependent behaviour with evidence.
