import { test, expect } from "@playwright/test";

test("SauceDemo login and inventory validation", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  const firstProduct = page.locator(".inventory_item").nth(0);
  const secondProduct = page.locator(".inventory_item").nth(1);

  await firstProduct.getByRole("button", { name: "Add to cart" }).click();
  await secondProduct.getByRole("button", { name: "Add to cart" }).click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("2");

  await firstProduct.getByRole("button", { name: "Remove" }).click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");

  await page.locator(".shopping_cart_link").click();
  await expect(page.locator(".cart_item")).toHaveCount(1);
});
