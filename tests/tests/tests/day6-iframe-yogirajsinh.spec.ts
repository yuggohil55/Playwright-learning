import { test, expect } from "@playwright/test";

test("Day 6 - Verify text in iframe", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/iframe");

  const frame = page.frameLocator("#mce_0_ifr");
  const editor = frame.locator("#tinymce");

  await expect(editor).toBeVisible();

  await editor.clear();
  await editor.fill("Yogirajsinh");

  await expect(editor).toHaveText("Yogirajsinh");
});
