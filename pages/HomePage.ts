import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  // page url
  public readonly url: string = "/";

  // Locators
  public readonly signUpLoginLink: Locator;
  public readonly deleteAccountLink: Locator;

  constructor(page: Page) {
    super(page);

    this.signUpLoginLink = this.page.getByRole("link", {
      name: "Signup / Login",
    });
    this.deleteAccountLink = this.page.getByRole("link", {
      name: "Delete Account",
    });
  }

  async openHomePage(): Promise<void> {
    await this.page.goto(this.url);
  }

  async navigateToSignupLoginPage(): Promise<void> {
    await this.signUpLoginLink.click();
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }
}
