import { test, expect } from "@playwright/test";

test("GET API - Verify request and response headers", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      headers: {
        Accept: "application/json",
      },
    },
  );

  console.log("Status:", response.status());

  const contentType = response.headers()["content-type"];
  console.log("Content-Type:", contentType);

  expect(response.status()).toBe(200);
  expect(contentType).toContain("application/json");
});
