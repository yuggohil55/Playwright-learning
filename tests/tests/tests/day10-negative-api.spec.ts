import { test, expect } from "@playwright/test";

test("GET API - Verify resource not found", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/po/9999",
  );

  console.log("Status:", response.status());

  expect(response.status()).toBe(404);
});
