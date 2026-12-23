import { test as base, expect } from "@playwright/test";
import { blockThirdParty } from "../utils/blockThirdParty";
import { HomePage } from "../pages/HomePage";
import { LoginSignupPage } from "../pages/LoginSignupPage";
import { SignupInfoPage } from "../pages/SignupInfoPage";
import { AccountCreatedPage } from "../pages/AccountCreatedPage";
import { AccountDeletedPage } from "../pages/AccountDeletedPage";
import { ContactUsPage } from "../pages/ContactUsPage";
import { ProductsPage } from "../pages/ProductsPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { PaymentPage } from "../pages/PaymentPage";
import { OrderPlacedPage } from "../pages/OrderPlacedPage";

type myFixtures = {
  homePage: HomePage;
  loginSignupPage: LoginSignupPage;
  signupInfoPage: SignupInfoPage;
  accountCreatedPage: AccountCreatedPage;
  accountDeletedPage: AccountDeletedPage;
  contactUsPage: ContactUsPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
  paymentPage: PaymentPage;
  orderPlacedPage: OrderPlacedPage;
};

export const test = base.extend<myFixtures>({
  context: async ({ context }, use) => {
    await blockThirdParty(context);
    await use(context);
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  loginSignupPage: async ({ page }, use) => {
    await use(new LoginSignupPage(page));
  },

  signupInfoPage: async ({ page }, use) => {
    await use(new SignupInfoPage(page));
  },

  accountCreatedPage: async ({ page }, use) => {
    await use(new AccountCreatedPage(page));
  },

  accountDeletedPage: async ({ page }, use) => {
    await use(new AccountDeletedPage(page));
  },

  contactUsPage: async ({ page }, use) => {
    await use(new ContactUsPage(page));
  },

  productsPage: async ({ page }, use) => {
    await use(new ProductsPage(page));
  },

  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },

  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },

  orderPlacedPage: async ({ page }, use) => {
    await use(new OrderPlacedPage(page));
  },
});

export { expect };
