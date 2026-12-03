import { test, expect } from "@playwright/test";

test("Day 5 - Handle JavaScript alerts", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  // Handle JavaScript alert
  page.on("dialog", async (dialog) => {
    console.log("Alert message:", dialog.message());
    await dialog.accept();
  });

  // Click alert button
  await page
    .getByRole("button", {
      name: "Click for JS Alert",
    })
    .click();

  // Verify result
  await expect(page.locator("#result")).toHaveText(
    "You successfully clicked an alert",
  );
});
