import { test, expect } from "@playwright/test";

test("Handle new browser tab", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/windows");

  // Wait for popup and click the link
  const popupPromise = page.waitForEvent("popup");

  await page.getByText("Click Here").click();

  const popup = await popupPromise;

  // Verify new tab content
  await expect(
    popup.getByRole("heading", {
      name: "New Window",
    }),
  ).toBeVisible();
});
