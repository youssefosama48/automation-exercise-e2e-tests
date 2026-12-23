import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  public readonly url: string = "/checkout";

  public readonly deliveryAddress: Locator =
    this.page.locator("#address_delivery");

  public readonly commentInput: Locator = this.page.locator(
    '#ordermsg textarea[name="message"]',
  );

  public readonly placeOrderLink: Locator = this.page.locator(
    'a.check_out[href="/payment"]',
  );

 
  // Actions
  async addComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderLink.click();
  }
}
