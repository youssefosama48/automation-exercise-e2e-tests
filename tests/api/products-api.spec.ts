import { test, expect } from "../../fixtures/fixtures.ts";
import {
  catalogProductId,
  type ApiProduct,
} from "../../test-data/productData.ts";

test.describe("E2E-804 - API-backed catalog validation", () => {
  test("should return a valid catalog that matches the UI price", async ({
    request,
    productsPage,
  }) => {
    const response = await request.get("/api/productsList");
    expect(response.status()).toBe(200);

    const { products }: { products: ApiProduct[] } = await response.json();
    expect(products.length).toBeGreaterThan(0);

    for (const product of products) {
      expect(product).toMatchObject({
        id: expect.any(Number),
        name: expect.stringMatching(/\S/),
        price: expect.stringMatching(/^Rs\. \d+$/),
        brand: expect.stringMatching(/\S/),
        category: {
          usertype: { usertype: expect.stringMatching(/\S/) },
          category: expect.stringMatching(/\S/),
        },
      });
    }

    const apiProduct = products.find(({ id }) => id === catalogProductId);
    expect(apiProduct, `Product ${catalogProductId} not found`).toBeDefined();

    await productsPage.openProductsPage();
    const card = productsPage.productCard(String(apiProduct!.id));

    await expect(card.locator(".productinfo p")).toHaveText(apiProduct!.name);
    await expect(card.locator(".productinfo h2")).toHaveText(apiProduct!.price);
  });
});
