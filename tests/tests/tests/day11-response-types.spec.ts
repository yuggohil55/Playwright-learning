import { test, expect } from "@playwright/test";

test("API - Verify response data types", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/users/1",
  );

  expect(response.status()).toBe(200);

  const body = await response.json();

  // Verify data types
  expect(typeof body.id).toBe("number");
  expect(typeof body.name).toBe("string");
  expect(typeof body.email).toBe("string");

  // Verify nested response data
  expect(typeof body.address.city).toBe("string");

  console.log("User ID:", body.id);
  console.log("Name:", body.name);
  console.log("City:", body.address.city);
});
