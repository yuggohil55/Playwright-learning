import { test, expect } from "@playwright/test";

test("GET API - Verify user details", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1",
  );

  console.log("Status:", response.status());

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  console.log("Response:", responseBody);

  expect(responseBody.id).toBe(1);
  expect(responseBody.name).toBe("Leanne Graham");
});
