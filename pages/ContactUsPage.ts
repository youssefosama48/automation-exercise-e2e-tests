import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import type { ContactFormData } from "../test-data/contactFormData";

export class ContactUsPage extends BasePage {
  public readonly url: string = "/contact_us";

  // Locators
  public readonly heading = this.page.getByRole("heading", {
    name: "Get In Touch",
  });
  public readonly nameInput = this.page.locator('[data-qa="name"]');
  public readonly emailInput = this.page.locator('[data-qa="email"]');
  public readonly subjectInput = this.page.locator('[data-qa="subject"]');
  public readonly messageInput = this.page.locator('[data-qa="message"]');
  public readonly fileInput = this.page.locator('input[name="upload_file"]');
  public readonly submitButton = this.page.locator('[data-qa="submit-button"]');
  public readonly successMessage = this.page.locator(".status.alert-success");

  constructor(page: Page) {
    super(page);
  }

  async openContactUsPage(): Promise<void> {
    await this.page.goto(this.url);
  }

  async fillContactForm(data: ContactFormData): Promise<void> {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
  }

  async uploadFile(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
  }

  async submitAndAcceptDialog(): Promise<string> {
    const dialogType = new Promise<string>((resolve) => {
      this.page.once("dialog", async (dialog) => {
        await dialog.accept();
        resolve(dialog.type());
      });
    });

    await this.submitButton.click();
    return dialogType;
  }
}
