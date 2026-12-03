import { test, expect } from "@playwright/test";

test("Day 7 - Verify web table", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/tables");

  const table = page.locator("#table1");

  // Verify table is visible
  await expect(table).toBeVisible();
  console.log("Table is visible: Yes");

  const tableCount = await page.locator("table").count();
  console.log(`Number of tables: ${tableCount}`);

  // Verify number of rows
  await expect(table.locator("tbody tr")).toHaveCount(4);

  // Verify first row contains a specific user
  const firstRow = table.locator("tbody tr").first();

  await expect(firstRow).toContainText("Smith");

  const frankRow = table.locator("tbody tr").filter({ hasText: "Frank" });

  await expect(frankRow).toHaveCount(1);
  await expect(frankRow).toContainText("fbach@yahoo.com");
  console.log(`Frank row count: ${await frankRow.count()}`);
  console.log(`Frank's email: ${await frankRow.locator("td").nth(2).innerText()}`);

  await frankRow.getByRole("link", { name: "edit" }).click();

  await expect(page).toHaveURL(/#edit/);
  console.log(`Edit link clicked. Current URL: ${page.url()}`);
});
