import { expect, test, Page } from "@playwright/test";

async function login(page: Page, username: string, password: string) {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill(username);
  await page.getByPlaceholder("Password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();
}

test.describe("Reusable Login Tests", () => {
  test("Valid login", async ({ page }) => {
    await login(page, "standard_user", "secret_sauce");
    await expect(page.getByText("Products")).toBeVisible();
  });

  test("Invalid username", async ({ page }) => {
    await login(page, "invalid_user", "secret_sauce");
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });

  test("Invalid password", async ({ page }) => {
    await login(page, "standard_user", "wrong_password");
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});
