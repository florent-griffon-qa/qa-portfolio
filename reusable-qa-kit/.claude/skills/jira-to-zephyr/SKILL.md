---
name: jira-to-zephyr
description: Convert Jira stories and acceptance criteria into reviewed Zephyr Scale test cases, optionally creating them through the configured integration.
---

# Jira to Zephyr Scale

Use when a user asks to analyze Jira requirements, design test cases, or create/update Zephyr
Scale cases from Jira. Follow [`docs/QA-GATES.md`](../../../docs/QA-GATES.md).

## Required inputs

- Jira issue key or an unambiguous issue link.
- Zephyr Scale project and destination folder/cycle, unless repository configuration supplies
  them.
- Connected Jira/Zephyr tools with the required read/write scopes for automatic creation.

Do not ask for a password, API token or secret in chat. Credentials belong in the approved
connector or secret store.

## Workflow

1. Read the Jira issue, description, latest acceptance criteria, comments that clarify behaviour,
   and relevant linked issues. Record the source revision/time when the connector provides it.
2. Separate explicit requirements from assumptions. List conflicts, missing expected outcomes,
   and non-testable statements as questions. Do not invent business rules.
3. Derive a compact scenario matrix covering each criterion and applicable positive, negative,
   boundary, authorization, state/persistence and error cases.
4. Draft each case with a unique action-and-outcome name, objective, priority, preconditions,
   labels, test type, test data, ordered steps and an observable expected result for each step.
5. Apply every gate in `docs/QA-GATES.md`. Map each case to the Jira key and acceptance criterion.
6. If the user requested creation, confirm destination and schema via repository configuration,
   search for an existing case using the configured idempotency key, and create only when no
   duplicate exists. If update policy is not defined, do not overwrite an existing case.
7. Read each created case back. Return Jira key, Zephyr key, name, destination, status, and
   coverage mapping. Report partial failures clearly.

## Safety and correctness

- Do not create records for criteria blocked by unresolved ambiguity.
- Do not treat a Jira issue's implementation notes as acceptance criteria unless identified as
  authoritative by the project.
- Never mark a test `Automated` until an automation exists and its CI status is verified. Use the
  configured Zephyr workflow status; do not assume custom statuses are installed.
- Use the Zephyr Scale API schema and project configuration for field names and enum values.
- Do not send Jira descriptions or test data to third-party systems beyond the configured Jira /
  Zephyr integration.
- Do not report a successful create based solely on the write response; read the record back.

## Output when not creating

Return the proposed cases in a reviewable table or structured payload, including Jira key,
acceptance criterion, case name, priority, preconditions, steps, expected results and automation
candidate. Clearly label it as a draft.
