import { test, expect } from "@playwright/test";

test("downloads a file", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/download");

  const downloadPromise = page.waitForEvent("download");

  await page.getByText("AssetPanda_Sample.csv").click();

  const download = await downloadPromise;

  console.log("Downloaded file:", download.suggestedFilename());

  expect(download.suggestedFilename()).toBe("AssetPanda_Sample.csv");
  console.log("File downloaded successfully");
  await page.waitForTimeout(6000); // Wait for 6 seconds
});
