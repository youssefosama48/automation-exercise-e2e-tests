import fs from "fs";
import { test, expect } from "../../fixtures/fixtures.ts";
import {
  cartProduct,
  orderComment,
  dummyCard,
} from "../../test-data/checkoutData.ts";

test.describe("E2E-803 - Checkout and invoice download", () => {
  test("should complete checkout and download the invoice", async ({
    productsPage,
    cartPage,
    checkoutPage,
    paymentPage,
    orderPlacedPage,
  }, testInfo) => {
    await productsPage.openProductsPage();
    await productsPage.addProductToCart(cartProduct.id);
    await expect(productsPage.addedModal).toBeVisible();
    await productsPage.viewCart();

    await expect(cartPage.productPrice(cartProduct.id)).toHaveText(
      cartProduct.price,
    );
    await expect(cartPage.productQuantity(cartProduct.id)).toHaveText("1");
    await expect(cartPage.productTotal(cartProduct.id)).toHaveText(
      cartProduct.price,
    );
    await cartPage.proceedToCheckout();

    await expect(checkoutPage.deliveryAddress).toContainText("Test Address");
    await checkoutPage.addComment(orderComment);
    await checkoutPage.placeOrder();

    await paymentPage.fillCardDetails(dummyCard);
    await paymentPage.payAndConfirm();

    await expect(orderPlacedPage.orderPlacedHeading).toHaveText(
      "Order Placed!",
    );
    await expect(
      orderPlacedPage.downloadInvoiceLink,
      "BLOCKER: Download Invoice is not available",
    ).toBeVisible();

    const download = await orderPlacedPage.downloadInvoice();
    expect(await download.failure()).toBeNull();

    const fileName = download.suggestedFilename();
    expect(fileName).toMatch(/invoice.*\.txt$/i);

    const filePath = testInfo.outputPath(fileName);
    await download.saveAs(filePath);
    expect(fs.existsSync(filePath)).toBe(true);
    expect(fs.statSync(filePath).size).toBeGreaterThan(0);

    await testInfo.attach("invoice", {
      path: filePath,
      contentType: "text/plain",
    });
  });
});
