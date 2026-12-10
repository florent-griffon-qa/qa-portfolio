# Project bootstrap

## Suggested repository layout

```text
playwright/
  config/                 # shared Playwright configuration
  fixtures/               # typed fixtures and authenticated contexts
  pages/                  # one Page Object per screen or meaningful component
  test-data/              # non-secret, environment-scoped test data
  tests/                  # specs grouped by feature or user journey
  types/                  # shared test types
docs/
  QA-GATES.md
  TEST-STRATEGY.md
  TRACEABILITY.md
.claude/
  agents/
  skills/
```

Adapt folder names to the repository's existing conventions rather than maintaining two
competing structures.

## Configuration boundaries

- Keep base URLs, timeouts, workers, retries and reporters in one Playwright config.
- Read credentials from environment variables or a secret manager. Never put them in specs,
  fixtures, reports, screenshots or committed test data.
- Keep safe example names and fake values in `.env.example`; exclude `.env`, reports, traces,
  browser state and generated test data in `.gitignore`.
- Use separate environment data files only for non-secret values. Validate required variables at
  startup and fail with a clear message when one is missing.
- Use one worker when tests share mutable accounts or environments. Increase parallelism only
  after tests own isolated data and cleanup is reliable.

## Test architecture

- Build locators from the observed DOM or accessible snapshot, not guesses.
- Keep selectors, navigation and reusable screen interactions in Page Objects or components.
- Keep business intent and assertions in specs.
- Make each test independent: create the data it needs, assert meaningful outcomes, and clean up
  in `finally` when cleanup is safe.
- Prefer role, label and visible text locators. Use test IDs where the application provides them.
- Use named steps for user-visible actions and assert the result after each important action.
- Centralize timeouts. Do not hide instability with arbitrary sleeps or broad retries.

## Bootstrap sequence

1. Identify application environments, authentication, test accounts and data ownership.
2. Agree on a small read-only smoke journey and its observable success condition.
3. Add configuration, fixtures, one Page Object and one smoke spec.
4. Run locally and in CI against the same browser/runtime versions.
5. Add reporting, trace retention and secret scanning before expanding coverage.
6. Record story-to-test-to-defect links in the traceability document.

`playwright/` contains a minimal TypeScript starting example. Install `@playwright/test` in the
new repository and run it with `BASE_URL` set. The example heading assertion is deliberately
generic; replace it only after observing the application's real DOM.
