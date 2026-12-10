# Reusable QA foundation

Portable starting point extracted from the QAFG Playwright approach. Copy the pieces that fit a
new repository; replace project-specific URLs, credentials, selectors, workflow names and Jira
project keys before running tests.

## Contents

- `.claude/agents/`: orchestration and independent review roles.
- `.claude/skills/playwright/`: UI automation rules based on observed behaviour.
- `.claude/skills/jira-to-zephyr/`: Jira acceptance criteria to Zephyr Scale test case workflow.
- `playwright/`: minimal TypeScript config, fixture, Page Object and spec templates.
- `docs/`: repository layout and setup checklist.

## Use in a new project

1. Copy `.claude/` and `docs/` into the new repository.
2. Add the Playwright directories described in `docs/PROJECT-BOOTSTRAP.md`.
3. Fill in `.env.example`; keep real credentials in an ignored `.env` or secret manager.
4. Configure Jira and Zephyr credentials through the approved connector or CI secret store.
5. Read `docs/QA-GATES.md`, adapt only the project-specific values, and verify the resulting
   workflow against a sample Jira story before enabling unattended creation.

This kit does not include Skaleet test data, production URLs, account fixtures, Jira issue data,
Zephyr payloads or local credentials.
