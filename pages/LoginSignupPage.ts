import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginSignupPage extends BasePage {
  // Page URL
  public readonly url = "/login";

  // Locators
  public readonly signupHeading: Locator;
  public readonly signupName: Locator;
  public readonly signupEmail: Locator;
  public readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);

    this.signupHeading = this.page.getByText("New User Signup!", {
      exact: true,
    });
    this.signupName = this.page.locator('[data-qa="signup-name"]');
    this.signupEmail = this.page.locator('[data-qa="signup-email"]');
    this.signupButton = this.page.locator('[data-qa="signup-button"]');
  }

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
