import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CheckoutPage extends BasePage {
  public readonly url: string = "/checkout";

  public readonly deliveryAddress: Locator;
  public readonly commentInput: Locator;
  public readonly placeOrderLink: Locator;

  constructor(page: Page) {
    super(page);

    this.deliveryAddress = this.page.locator("#address_delivery");
    this.commentInput = this.page.locator('#ordermsg textarea[name="message"]');
    this.placeOrderLink = this.page.locator('a.check_out[href="/payment"]');
  }

  async addComment(comment: string): Promise<void> {
    await this.commentInput.fill(comment);
  }

  async placeOrder(): Promise<void> {
    await this.placeOrderLink.click();
  }
}
