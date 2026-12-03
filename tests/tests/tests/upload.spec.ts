import { test, expect, Page } from "@playwright/test";

test("uploads a file", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/upload");
  await page
    .locator("#file-upload")
    .setInputFiles(
      "C:\\Users\\YogirajsinhGohil\\Downloads\\AssetPanda_Sample.csv",
    );
  await page.locator("#file-submit").click();
  console.log("File uploaded successfully");
  await expect(page.getByText("File Uploaded!")).toBeVisible();
  await expect(page.locator("#uploaded-files")).toHaveText(
    "AssetPanda_Sample.csv",
  );
  await expect(page.getByText("File Uploaded!")).toBeVisible();

  await expect(page.locator("#uploaded-files")).toHaveText(
    "AssetPanda_Sample.csv",
  );
});
