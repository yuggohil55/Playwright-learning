import { test, expect } from "@playwright/test";

test("SauceDemo login and inventory validation", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(page.getByText("Products")).toBeVisible();
    const dropdown = page.locator(".product_sort_container");
    await dropdown.selectOption("lohi");

    const productNames = page.locator(".inventory_item_name");

await expect(productNames).toHaveCount(6);
await expect(productNames.first()).toHaveText("Sauce Labs Onesie");
await expect(productNames.last()).toHaveText("Sauce Labs Fleece Jacket");
});