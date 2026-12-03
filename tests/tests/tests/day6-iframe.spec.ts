import { test, expect } from "@playwright/test";

test("Day 6 - Handle iframe", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/iframe");

  const frame = page.frameLocator("#mce_0_ifr");

  const editor = frame.locator("#tinymce");

  await expect(editor).toBeVisible();

  await editor.clear();
  await editor.fill("Hello Playwright");

  await expect(editor).toHaveText("Hello Playwright");
});
