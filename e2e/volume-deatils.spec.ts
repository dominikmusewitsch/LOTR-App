// e2e/volume-details.spec.ts
import { test, expect } from "@playwright/test";

test("volume details page", async ({ page }) => {
  // Volumes-Seite aufrufen
  await page.goto("/volumes");

  // Auf einen Volume-Link klicken
  await page.getByRole("link", { name: "The Fellowship of the Ring" }).click();

  // URL prüfen (dynamischer Teil /volumes/[id])
  await expect(page).toHaveURL(/\/volumes\/[0-9a-zA-Z-]+/);

  // Titel & Beschreibung prüfen
  await expect(
    page.getByRole("heading", { name: "The Fellowship of the Ring" })
  ).toBeVisible();
  await expect(page.getByText(/The Fellowship of the Ring is/i)).toBeVisible();
});
