import { test, expect } from "@playwright/test";

test("SauceDemo login and inventory validation", async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");

  //Login to the application
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();

  //Add one product to cart
  await page.getByRole("button", { name: "Add to cart" }).first().click();
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  await page.locator(".shopping_cart_link").click();
  await page.getByRole("button", { name: "Checkout" }).click();

  await page.getByPlaceholder("First Name").fill("Yogirajsinh");
  await page.getByPlaceholder("Last Name").fill("Gohil");
  await page.getByPlaceholder("Zip/Postal Code").fill("380015");

  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("Checkout: Overview")).toBeVisible();

  await expect(page.getByText("Total: $32.39")).toBeVisible();

  await page.getByRole("button", { name: "Finish" }).click();

  await expect(page.getByText("Thank you for your order!")).toBeVisible();
});
