import { test, expect } from "@playwright/test";

test.describe("SauceDemo Login Tests", () => {
  test("Valid login", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(page.getByText("Products")).toBeVisible();
    console.log("Login successful and Products page is visible.");
  });

  test("Invalid login", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.getByPlaceholder("Username").fill("standard_users");
    await page.getByPlaceholder("Password").fill("secret_sauce2");
    await page.getByRole("button", { name: "Login" }).click();

    await expect(
      page.getByText(
        "Epic sadface: Username and password do not match any user in this service",
      ),
    ).toBeVisible();
    console.log("Invalid login attempt detected and error message is visible.");
  });
});
