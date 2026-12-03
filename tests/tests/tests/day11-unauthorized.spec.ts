import { test, expect } from "@playwright/test";

test("API - Verify request without token is unauthorized", async ({
  request,
}) => {
  const response = await request.get("https://httpbin.org/bearer");

  console.log("Status:", response.status());

  expect(response.status()).toBe(401);
});
