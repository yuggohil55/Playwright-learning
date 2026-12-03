
import { test, expect } from '@playwright/test';

test('Verify successful login', async ({ page }) => {

  // Open website
  await page.goto('https://www.saucedemo.com/');

  // Enter username
  await page.getByPlaceholder('Username').fill('standard_user');

  // Enter password
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Click Login
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify Products heading
  await expect(page.getByText('Products')).toBeVisible();

});
