import { test, expect } from "@playwright/test";

/**
 * E2E tests for the admin CMS.
 *
 * These tests require:
 *   - A running Next.js server (handled by playwright.config.ts webServer)
 *   - NEXT_PUBLIC_* env vars pointing to real (or test) AWS resources
 *   - A Cognito user with credentials in TEST_ADMIN_EMAIL / TEST_ADMIN_PASSWORD
 *
 * Set those in a .env.test.local file (not committed).
 */

const EMAIL = process.env.TEST_ADMIN_EMAIL ?? "";
const PASSWORD = process.env.TEST_ADMIN_PASSWORD ?? "";

test.describe("Admin CMS", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/admin");
  });

  test("shows the Cognito login form", async ({ page }) => {
    await expect(page.getByRole("heading", { name: /sign in/i })).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/password/i)).toBeVisible();
  });

  test("shows error on bad credentials", async ({ page }) => {
    await page.getByLabel(/email/i).fill("wrong@example.com");
    await page.getByLabel(/password/i).fill("wrongpassword");
    await page.getByRole("button", { name: /sign in/i }).click();
    await expect(page.getByText(/incorrect username or password/i)).toBeVisible({
      timeout: 8000,
    });
  });

  test.describe("authenticated", () => {
    test.skip(!EMAIL || !PASSWORD, "TEST_ADMIN_EMAIL / TEST_ADMIN_PASSWORD not set");

    test.beforeEach(async ({ page }) => {
      await page.getByLabel(/email/i).fill(EMAIL);
      await page.getByLabel(/password/i).fill(PASSWORD);
      await page.getByRole("button", { name: /sign in/i }).click();
      // Wait for the CMS shell to appear
      await expect(page.getByText("John Fowler CMS")).toBeVisible({ timeout: 15000 });
    });

    test("displays the item list after login", async ({ page }) => {
      await expect(page.getByRole("button", { name: /add item/i })).toBeVisible();
    });

    test("can add a new item", async ({ page }) => {
      await page.getByRole("button", { name: /add item/i }).click();
      await expect(page.getByText("Add Item")).toBeVisible();

      await page.getByLabel(/name/i).fill("E2E Test Chair");
      await page.getByLabel(/category/i).fill("Chairs");
      await page.getByLabel(/price/i).fill("199");
      await page.getByLabel(/description/i).fill("An end-to-end test item.");

      await page.getByRole("button", { name: /add item/i }).click();

      // Should show success snackbar
      await expect(page.getByText("Item added")).toBeVisible({ timeout: 10000 });
      // Should appear in the list
      await expect(page.getByText("E2E Test Chair")).toBeVisible();
    });

    test("can edit an existing item", async ({ page }) => {
      // Click the first edit button
      const editButtons = page.getByRole("button", { name: /edit/i });
      await editButtons.first().click();

      await expect(page.getByText("Edit Item")).toBeVisible();

      const nameField = page.getByLabel(/name/i);
      await nameField.clear();
      await nameField.fill("Updated Item Name");
      await page.getByRole("button", { name: /update/i }).click();

      await expect(page.getByText("Item updated")).toBeVisible({ timeout: 10000 });
    });

    test("can delete an item after confirmation", async ({ page }) => {
      const deleteButtons = page.getByRole("button", { name: /delete/i });
      const count = await deleteButtons.count();
      test.skip(count === 0, "No items to delete");

      await deleteButtons.first().click();

      // Confirm dialog should appear
      await expect(page.getByText("Delete item?")).toBeVisible();
      await page.getByRole("button", { name: /^delete$/i }).click();

      await expect(page.getByText("Item deleted")).toBeVisible({ timeout: 10000 });
    });

    test("can sign out", async ({ page }) => {
      await page.getByRole("button", { name: /sign out/i }).click();
      await expect(page.getByRole("heading", { name: /sign in/i })).toBeVisible({
        timeout: 5000,
      });
    });
  });
});
