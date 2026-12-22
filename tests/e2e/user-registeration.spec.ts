import { test, expect } from "../../fixtures/fixtures.ts";
import { createTestUser } from "../../test-data/testUserData.ts";

test.describe("E2E-801 - Registration and cleanup flow", () => {
  test.beforeEach("Open homepage before each test", async ({ homePage }) => {
    await homePage.openHomePage();
  });

  test("should register a new user and delete the account successfully", async ({
    homePage,
    loginSignupPage,
    signupInfoPage,
    accountCreatedPage,
    accountDeletedPage,
  }) => {
    // Prepare test data: Generate unique test data for this execution.
    const user = createTestUser();

    // Step 1: Navigate to the login/signup page.
    await homePage.navigateToSignupLoginPage();

    // Step 2: Verify that the registration section is displayed.
    await expect(loginSignupPage.signupHeading).toBeVisible();

    // Step 3: Submit the initial registration details.
    await loginSignupPage.fillSignupName(user.name);
    await loginSignupPage.fillSignupEmail(user.email);
    await loginSignupPage.clickSignupButton();

    // Step 4: Verify that the account information form is displayed.
    await expect(signupInfoPage.accountInfoHeading).toBeVisible();

    // Step 5: Complete and submit the account registration form.
    await signupInfoPage.createNewAccount(user);

    // Step 6: Verify successful account creation.
    await expect(accountCreatedPage.accountCreatedMessage).toHaveText(
      "Account Created!",
    );

    // Step 7: Return to the homepage.
    await accountCreatedPage.continueToHomepage();

    // Step 8: Delete the newly created test account.
    await homePage.deleteAccount();

    // Step 9: Verify successful account deletion.
    await expect(accountDeletedPage.accountDeletedMessage).toHaveText(
      "Account Deleted!",
    );
  });
});
