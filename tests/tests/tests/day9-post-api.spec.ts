import { test, expect } from "@playwright/test";

test("POST API - Create a new user", async ({ request }) => {
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/users",
    {
      data: {
        name: "Yug",
        username: "yugqa",
        email: "yug@example.com",
      },
    },
  );

  console.log("Status:", response.status());

  const responseBody = await response.json();

  console.log("Response:", responseBody);

  expect(response.status()).toBe(201);
  expect(responseBody.name).toBe("Yug");
  expect(responseBody.username).toBe("yugqa");
});
