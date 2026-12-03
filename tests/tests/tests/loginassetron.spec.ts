import { expect, test } from "@playwright/test";

test("signs in to Assetron", async ({ page }) => {
  const email = process.env.ASSETRON_EMAIL;
  const password = process.env.ASSETRON_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "Set ASSETRON_EMAIL and ASSETRON_PASSWORD to run this test.",
    );
  }

  await page.goto("https://app.assetron.dev/");
  await page.getByRole("textbox", { name: "Work email" }).fill(email);
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: /Continue with password/ }).click();
  await page.getByRole("textbox", { name: "Password" }).fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL(/\/organizations\/[^/]+\/service-desk\/home$/);
  await expect(page.getByRole("heading", { name: "Home" })).toBeVisible();
});
