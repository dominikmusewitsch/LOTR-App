// e2e/homepage.spec.ts
import { test, expect } from "@playwright/test";

test("homepage loads correctly", async ({ page }) => {
  await page.goto("http://localhost:3000/");

  // URL prüfen
  await expect(page).toHaveURL("/");

  // Page Content prüfen
  await expect(page.getByText("Home")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Volumes", exact: true })
  ).toBeVisible();
  await expect(
    page.getByText("© 2025 The Lord of the Rings Mini App")
  ).toBeVisible();
});
