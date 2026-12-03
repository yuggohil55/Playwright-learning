import { test, expect } from "@playwright/test";

test("API - Verify bearer token authentication", async ({ request }) => {
  const response = await request.get("https://httpbin.org/bearer", {
    headers: {
      Authorization: "Bearer qa-practice-token",
    },
  });

  console.log("Status:", response.status());

  const responseBody = await response.json();

  console.log("Response:", responseBody);

  expect(response.status()).toBe(200);
  expect(responseBody.authenticated).toBe(true);
  expect(responseBody.token).toBe("qa-practice-token");
});
