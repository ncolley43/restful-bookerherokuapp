import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export const ADMIN_USERNAME = process.env.UI_ADMIN_USERNAME ?? 'admin';
export const ADMIN_PASSWORD = process.env.UI_ADMIN_PASSWORD ?? 'password';

/** Admin login: /admin */
export class AdminLoginPage extends BasePage {
  readonly heading: Locator;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorAlert: Locator;
  readonly frontPageLink: Locator;

  constructor(page: Page) {
    super(page);

    this.heading = page.getByRole('heading', { name: 'Login' });
    this.username = page.locator('#username');
    this.password = page.locator('#password');
    this.loginButton = page.locator('#doLogin');
    this.errorAlert = page.locator('.alert-danger');
    this.frontPageLink = page.locator('#frontPageLink');
  }

  async goto(): Promise<void> {
    await this.open('/admin');
  }

  async login(username = ADMIN_USERNAME, password = ADMIN_PASSWORD): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}
