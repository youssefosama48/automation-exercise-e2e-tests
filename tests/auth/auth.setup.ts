import fs from "fs";
import { test as setup, expect } from "../../fixtures/fixtures.ts";
import { createTestUser } from "../../test-data/testUserData.ts";
import { authFile } from "../../utils/authPaths.ts";

setup(
  "register a disposable user and save auth state",
  async ({
    page,
    homePage,
    loginSignupPage,
    signupInfoPage,
    accountCreatedPage,
  }) => {
    fs.rmSync(authFile, { force: true });
    const user = createTestUser();

    await homePage.openHomePage();
    await homePage.navigateToSignupLoginPage();
    await expect(loginSignupPage.signupHeading).toBeVisible();
    await loginSignupPage.signup(user.name, user.email);
    await expect(signupInfoPage.accountInfoHeading).toBeVisible();
    await signupInfoPage.createNewAccount(user);
    await expect(accountCreatedPage.accountCreatedMessage).toHaveText(
      "Account Created!",
    );

    await page.context().storageState({ path: authFile });

    await accountCreatedPage.continueToHomepage();
    await expect(homePage.deleteAccountLink).toBeVisible();
  },
);
