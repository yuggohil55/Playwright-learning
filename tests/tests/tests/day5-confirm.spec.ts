import { test, expect } from "@playwright/test";

test("Handle JavaScript confirm - Cancel", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

  // Handle confirmation dialog
  page.on("dialog", async (dialog) => {
    console.log("Dialog type:", dialog.type());
    console.log("Dialog message:", dialog.message());

    await dialog.dismiss();
  });

  // Click confirm button
  await page
    .getByRole("button", {
      name: "Click for JS Confirm",
    })
    .click();

  // Verify Cancel result
  await expect(page.locator("#result")).toHaveText("You clicked: Cancel");
});
