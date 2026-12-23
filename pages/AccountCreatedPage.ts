import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AccountCreatedPage extends BasePage {
  // Page Url
  public readonly url: string = "/account_created";

  //Locators
  public readonly accountCreatedMessage: Locator = this.page.locator(
    '[data-qa="account-created"]',
  );

  public readonly continueButton: Locator = this.page.locator(
    '[data-qa="continue-button"]',
  );

  // Page Actions
  async getAccountCreatedMessage(): Promise<string | null> {
    return await this.accountCreatedMessage.textContent();
  }

  async continueToHomepage(): Promise<void> {
    await this.continueButton.click();
  }
}
