import { expect, test, Page } from "@playwright/test";

async function loginsuccessful(page: Page) {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  console.log("Login successful");
}

async function loginunsuccessful(page: Page) {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("standard_user");
  await page.getByPlaceholder("Password").fill("wrong_password");
  await page.getByRole("button", { name: "Login" }).click();
  console.log("Login unsuccessful");
}

async function invaliduser(page: Page) {
  await page.goto("https://www.saucedemo.com/");

  await page.getByPlaceholder("Username").fill("invalid_user");
  await page.getByPlaceholder("Password").fill("secret_sauce");
  await page.getByRole("button", { name: "Login" }).click();
  console.log("Login unsuccessful");
}
