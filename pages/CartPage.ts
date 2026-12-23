import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CartPage extends BasePage {
  public readonly url: string = "/view_cart";

  public readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.proceedToCheckoutButton = this.page.getByText("Proceed To Checkout", {
      exact: true,
    });
  }

  productRow(productId: string): Locator {
    return this.page.locator(`#product-${productId}`);
  }

  productPrice(productId: string): Locator {
    return this.productRow(productId).locator(".cart_price p");
  }

  productQuantity(productId: string): Locator {
    return this.productRow(productId).locator(".cart_quantity button");
  }

  productTotal(productId: string): Locator {
    return this.productRow(productId).locator(".cart_total_price");
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
