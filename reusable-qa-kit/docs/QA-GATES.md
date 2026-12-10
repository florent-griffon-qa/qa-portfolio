# QA gates

Apply these checks to every story before test case creation and automation.

## Requirement quality

- Story has a clear user, intent and value, or the missing parts are explicitly marked for product
  clarification.
- Acceptance criteria describe observable outcomes and include relevant success and refusal paths.
- Preconditions, permissions, state transitions, boundaries and error cases are explicit where
  they change expected behaviour.
- Ambiguous, contradictory or untestable statements are reported as questions. Do not silently
  invent expected behaviour.

## Test design

- Every acceptance criterion maps to at least one test scenario, or has a documented reason for
  exclusion.
- Include positive, negative, boundary, permissions and persistence scenarios when applicable.
- Each case has a unique name, objective, priority, preconditions, steps, test data and expected
  result for every step.
- Expected results are measurable and distinguish the correct requirement from known current
  defects.
- Avoid duplicate cases; link related cases where one scenario covers several criteria.
- Mark UI/API/manual automation feasibility and automation status honestly.

## Zephyr write gate

Before creating or changing a Zephyr test case:

1. Confirm the Jira project, issue key, Zephyr product (Scale), target folder/cycle and required
   fields from configuration or the user-provided request.
2. Read the source Jira issue and its latest acceptance criteria. Preserve the issue key and link.
3. Generate a proposed case set and run all Requirement quality and Test design checks.
4. If any blocking ambiguity remains, return the questions and create nothing for the affected
   criteria.
5. Validate the payload against the connected Zephyr API schema. Never guess an enum, custom
   field, folder ID or test step format.
6. Create cases idempotently: search for an existing case by the configured stable external
   reference before creating. Update only when the configured policy permits it.
7. Read the created records back and report their keys, Jira links, status and any failures.

When the user explicitly asks for automatic creation and the integration is configured, create
after these gates pass. Ask only when a decision is missing, the API would overwrite an existing
case, or a required field has no safe default. Never claim success until the created cases have
been read back from Zephyr.

## Automation readiness

- Automation is independently valuable and not dependent on execution order.
- Test data is isolated or concurrency is constrained.
- Assertions validate outcomes, not merely that an action did not throw.
- Cleanup has a defined owner and does not erase shared or user-owned data.
- The spec links to Jira and, once assigned, the Zephyr test key.
- Failure artifacts are useful and scrubbed of secrets and personal data.
