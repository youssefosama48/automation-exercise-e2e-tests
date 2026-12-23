import { type BrowserContext } from "@playwright/test";

export async function blockThirdParty(context: BrowserContext): Promise<void> {
  await context.route(
    (url) => url.hostname !== "automationexercise.com",
    (route) => route.abort(),
  );
}
