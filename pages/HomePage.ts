import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  // page url
  public readonly url: string = "/";

  // Locators
  public readonly signUpLoginLink: Locator = this.page.getByRole("link", {
    name: "Signup / Login",
  });

  public readonly deleteAccountLink: Locator = this.page.getByRole("link", {
    name: "Delete Account",
  });

  // Actions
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
