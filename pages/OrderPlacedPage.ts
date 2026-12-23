import { type Page, type Locator, type Download } from "@playwright/test";
import { BasePage } from "./BasePage";

export class OrderPlacedPage extends BasePage {
  public readonly orderPlacedHeading: Locator = this.page.locator(
    '[data-qa="order-placed"]',
  );
  public readonly downloadInvoiceLink: Locator = this.page.getByRole("link", {
    name: "Download Invoice",
  });

  async downloadInvoice(): Promise<Download> {
    const downloadPromise = this.page.waitForEvent("download");
    await this.downloadInvoiceLink.click();
    return downloadPromise;
  }
}
