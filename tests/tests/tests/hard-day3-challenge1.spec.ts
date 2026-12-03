import { test, expect } from "@playwright/test";

test("SauceDemo login and inventory validation", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  await expect(
    page.getByRole("button", { name: "Add to cart" }).first(),
  ).toBeVisible();
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.getByRole("button", { name: "Remove" })).toBeVisible();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  await page.getByRole("button", { name: "Add to cart" }).nth(1).click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("2");
});
