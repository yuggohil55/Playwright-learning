import { test, expect } from "@playwright/test";

test("Day 4 - Handle web elements", async ({ page }) => {
  // Open application
  await page.goto("https://www.saucedemo.com/");

  // Enter username and password
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");

  // Verify username value
  await expect(page.getByPlaceholder("Username")).toHaveValue("standard_user");

  // Click login
  await page.getByRole("button", { name: "Login" }).click();

  // Verify inventory page
  await expect(page.getByText("Products")).toBeVisible();

  // Count Add to cart buttons
  const addToCartButtons = page.getByRole("button", {
    name: "Add to cart",
  });

  await expect(addToCartButtons).toHaveCount(6);

  // Click first Add to cart button
  await addToCartButtons.nth(1).click();

  // Verify button changes to Remove
  await expect(
    page.getByRole("button", { name: "Remove" }).first(),
  ).toBeVisible();

  // Verify shopping cart badge
  await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
});
