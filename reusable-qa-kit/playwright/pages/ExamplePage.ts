import type { Page } from '@playwright/test';

/**
 * Replace this example only after inspecting the target page's real DOM/ARIA snapshot.
 * VALIDATED: not yet validated against an application.
 * DOM STRUCTURE: document the observed roles, names and stable identifiers here.
 * USE CASES: list the scenarios that use this page object.
 * INVARIANTS: record visible outcomes and state assumptions relied on by callers.
 */
export class ExamplePage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
