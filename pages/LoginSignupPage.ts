import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginSignupPage extends BasePage {
  // Page URL
  public readonly url = "/login";

  // Locators
  public readonly signupHeading: Locator = this.page.getByText(
    "New User Signup!",
    {
      exact: true,
    },
  );

  public readonly signupName: Locator = this.page.locator(
    '[data-qa="signup-name"]',
  );

  public readonly signupEmail: Locator = this.page.locator(
    '[data-qa="signup-email"]',
  );

  public readonly signupButton: Locator = this.page.locator(
    '[data-qa="signup-button"]',
  );

  // Actions
  async fillSignupName(name: string): Promise<void> {
    await this.signupName.fill(name);
  }

  async fillSignupEmail(email: string): Promise<void> {
    await this.signupEmail.fill(email);
  }

  async clickSignupButton(): Promise<void> {
    await this.signupButton.click();
  }

  async signup(name: string, email: string): Promise<void> {
    await this.fillSignupName(name);
    await this.fillSignupEmail(email);
    await this.clickSignupButton();
  }
}
