import path from "path";
import { test, expect } from "../../fixtures/fixtures.ts";
import { contactFormData } from "../../test-data/contactFormData.ts";

const attachmentPath = path.join(
  __dirname,
  "../../test-data/files/support-attachment.txt",
);

test.describe("E2E-802 - Support attachment workflow", () => {
  test("should submit the support form with an attachment", async ({
    contactUsPage,
  }) => {
    await contactUsPage.openContactUsPage();
    await expect(contactUsPage.heading).toBeVisible();

    await contactUsPage.fillContactForm(contactFormData);
    await contactUsPage.uploadFile(attachmentPath);
    await expect(contactUsPage.fileInput).toHaveValue(
      /support-attachment\.txt$/,
    );

    const dialogType = await contactUsPage.submitAndAcceptDialog();
    expect(dialogType).toBe("confirm");

    await expect(contactUsPage.successMessage).toHaveText(
      "Success! Your details have been submitted successfully.",
    );
  });
});
