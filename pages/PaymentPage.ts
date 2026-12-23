import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";
import type { PaymentCard } from "../test-data/checkoutData";

export class PaymentPage extends BasePage {
  public readonly url: string = "/payment";

  public readonly nameOnCardInput: Locator;
  public readonly cardNumberInput: Locator;
  public readonly cvcInput: Locator;
  public readonly expiryMonthInput: Locator;
  public readonly expiryYearInput: Locator;
  public readonly payButton: Locator;

  constructor(page: Page) {
    super(page);

    this.nameOnCardInput = this.page.locator('[data-qa="name-on-card"]');
    this.cardNumberInput = this.page.locator('[data-qa="card-number"]');
    this.cvcInput = this.page.locator('[data-qa="cvc"]');
    this.expiryMonthInput = this.page.locator('[data-qa="expiry-month"]');
    this.expiryYearInput = this.page.locator('[data-qa="expiry-year"]');
    this.payButton = this.page.locator('[data-qa="pay-button"]');
  }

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
