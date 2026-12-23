import fs from "fs";
import { test as teardown, expect } from "@playwright/test";
import { HomePage } from "../../pages/HomePage.ts";
import { AccountDeletedPage } from "../../pages/AccountDeletedPage.ts";
import { authFile } from "../../utils/authPaths.ts";
import { blockThirdParty } from "../../utils/blockThirdParty.ts";

teardown("delete the disposable user", async ({ browser }) => {
  teardown.skip(!fs.existsSync(authFile), "No auth state to clean up");

  const context = await browser.newContext({ storageState: authFile });
  await blockThirdParty(context);
  const page = await context.newPage();
  const homePage = new HomePage(page);
  const accountDeletedPage = new AccountDeletedPage(page);

  await homePage.openHomePage();
  await homePage.deleteAccount();
  await expect(accountDeletedPage.accountDeletedMessage).toHaveText(
    "Account Deleted!",
  );

  await context.close();
  fs.rmSync(authFile, { force: true });
});
