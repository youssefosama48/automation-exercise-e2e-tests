import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountDeletedPage extends BasePage {
  // Page Url
  public readonly url: string = "/delete_account";

  //Locators
  public readonly accountDeletedMessage: Locator;
  public readonly continueButton: Locator;

  // Page Constructor
  constructor(page: Page) {
    super(page);

    this.accountDeletedMessage = this.page.locator(
      '[data-qa="account-deleted"]',
    );
    this.continueButton = this.page.getByRole("button", { name: "Continue" });
  }

  // Actions
  async getAccountDeletedMessage(): Promise<string | null> {
    return await this.accountDeletedMessage.textContent();
  }

  async continueToHomepage(): Promise<void> {
    await this.continueButton.click();
  }
}
