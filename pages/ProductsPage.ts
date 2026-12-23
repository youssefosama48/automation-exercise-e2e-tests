import { type Page, type Locator } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ProductsPage extends BasePage {
  public readonly url: string = "/products";

  public readonly addedModal: Locator;
  public readonly viewCartLink: Locator;

  constructor(page: Page) {
    super(page);

    this.addedModal = this.page
      .locator(".modal-content")
      .filter({ hasText: "Your product has been added to cart." });
    this.viewCartLink = this.addedModal.getByRole("link", {
      name: "View Cart",
    });
  }

  async openProductsPage(): Promise<void> {
    await this.page.goto(this.url);
  }

  async addProductToCart(productId: string): Promise<void> {
    await this.page.locator(`a[data-product-id="${productId}"]`).click();
  }

  async viewCart(): Promise<void> {
    await this.viewCartLink.click();
  }
}
