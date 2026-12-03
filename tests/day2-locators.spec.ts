import { test, expect } from "@playwright/test";

test("Verify login page using different locators", async ({ page }) => {
  // Open SauceDemo
  await page.goto("https://www.saucedemo.com/");

  await expect(page.getByPlaceholder("Username")).toBeVisible();

  await expect(page.getByPlaceholder("Password")).toBeVisible();
  // Locator 3: Role
  await expect(page.getByRole("button", { name: "Login" })).toBeVisible();

  // Locator 4: CSS selector
  await expect(page.locator('[data-test="username"]')).toBeVisible();

  // Locator 5: Visible text
  await expect(page.getByText("Swag Labs")).toBeVisible();
});
