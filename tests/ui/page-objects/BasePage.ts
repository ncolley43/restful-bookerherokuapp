import { Page } from '@playwright/test';

export const UI_BASE_URL = process.env.UI_BASE_URL ?? 'https://automationintesting.online';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  protected async open(path = '/'): Promise<void> {
    await this.page.goto(new URL(path, UI_BASE_URL).toString());
  }
}
