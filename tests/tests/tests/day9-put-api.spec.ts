import { test, expect } from "@playwright/test";

test("PUT API - Update user details", async ({ request }) => {
  const response = await request.put(
    "https://jsonplaceholder.typicode.com/users/1",
    {
      data: {
        id: 1,
        name: "Yug Updated",
        username: "yugqa",
        email: "yug.updated@example.com",
      },
    },
  );

  const responseBody = await response.json();

  console.log("Status:", response.status());
  console.log("Updated User:", responseBody);

  expect(response.status()).toBe(200);
  expect(responseBody.id).toBe(1);
  expect(responseBody.name).toBe("Yug Updated");
  expect(responseBody.email).toBe("yug.updated@example.com");
});
