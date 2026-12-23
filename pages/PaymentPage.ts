import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import type { PaymentCard } from "../test-data/checkoutData";

export class PaymentPage extends BasePage {
  public readonly url: string = "/payment";


  // Locators
  public readonly nameOnCardInput: Locator = this.page.locator(
    '[data-qa="name-on-card"]',
  );
  public readonly cardNumberInput: Locator = this.page.locator(
    '[data-qa="card-number"]',
  );
  public readonly cvcInput: Locator = this.page.locator('[data-qa="cvc"]');
  public readonly expiryMonthInput: Locator = this.page.locator(
    '[data-qa="expiry-month"]',
  );
  public readonly expiryYearInput: Locator = this.page.locator(
    '[data-qa="expiry-year"]',
  );
  public readonly payButton: Locator = this.page.locator(
    '[data-qa="pay-button"]',
  );

  // Actions
  async fillCardDetails(card: PaymentCard): Promise<void> {
    await this.nameOnCardInput.fill(card.nameOnCard);
    await this.cardNumberInput.fill(card.number);
    await this.cvcInput.fill(card.cvc);
    await this.expiryMonthInput.fill(card.expiryMonth);
    await this.expiryYearInput.fill(card.expiryYear);
  }

  async payAndConfirm(): Promise<void> {
    await this.payButton.click();
  }
}
