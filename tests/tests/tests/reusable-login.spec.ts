import { expect, test, Page } from "@playwright/test";

async function login(page: Page) {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
}

test.describe("Reusable Login Tests", () => {
  test("Verify successful login", async ({ page }) => {
    await login(page);
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("Verify inventory products", async ({ page }) => {
    await login(page);
    await expect(page.locator(".inventory_item")).toHaveCount(6);
  });
});
