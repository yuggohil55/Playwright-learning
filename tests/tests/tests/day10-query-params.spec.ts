import { test, expect } from "@playwright/test";

test("GET posts using query parameters", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts",
    {
      params: {
        userId: 2,
      },
    },
  );

  const responseBody = await response.json();

  console.log("Status:", response.status());
  console.log("Show the total posts:", responseBody.length);

  expect(response.status()).toBe(200);
  expect(responseBody.length).toBeGreaterThan(0);

  for (const post of responseBody) {
    expect(post.userId).toBe(2);
  }
});
