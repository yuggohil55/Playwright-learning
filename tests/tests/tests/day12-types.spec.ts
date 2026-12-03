import { test, expect } from "@playwright/test";

test("Day 12 - TypeScript variables and data types", async () => {
  const username: string = "standard_user";
  const age: number = 31;
  const isActive: boolean = true;

  console.log("Username:", username);
  console.log("Age:", age);
  console.log("Active:", isActive);

  expect(username).toBe("standard_user");
  expect(age).toBe(31);
  expect(isActive).toBe(true);
});
