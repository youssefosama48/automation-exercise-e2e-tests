import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  public readonly url: string = "/products";

  public readonly addedModal: Locator = this.page
    .locator(".modal-content")
    .filter({ hasText: "Your product has been added to cart." });

  public readonly viewCartLink: Locator = this.addedModal.getByRole("link", {
    name: "View Cart",
  });

  // Actions
  productCard(productId: string): Locator {
    return this.page.locator(".product-image-wrapper").filter({
      has: this.page.locator(`.productinfo a[data-product-id="${productId}"]`),
    });
  }

  async openProductsPage(): Promise<void> {
    await this.page.goto(this.url);
  }

  async addProductToCart(productId: string): Promise<void> {
    const card = this.productCard(productId);

    await card.hover();
    await card
      .locator(`.product-overlay a[data-product-id="${productId}"]`)
      .click();
  }

  async viewCart(): Promise<void> {
    await this.viewCartLink.click();
  }
}
