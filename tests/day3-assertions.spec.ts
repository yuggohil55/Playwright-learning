import { test, expect } from "@playwright/test";

test("Day 3 - Verify login using assertions", async ({ page }) => {
  // Open SauceDemo
  await page.goto("https://www.saucedemo.com/");

  // Verify login button is visible
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

  // Verify login button is enabled
  await expect(page.getByRole("button", { name: "Login" })).toBeEnabled();

  // Enter credentials
  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");

  // Click Login
  await page.getByRole("button", { name: "Login" }).click();

  // Verify Products page
  await expect(page.getByText("Products")).toBeVisible();

  // Verify URL
  await expect(page).toHaveURL(/inventory/);
});
