// e2e/volumes.spec.ts
import { test, expect } from "@playwright/test";

test("navigate to volumes page", async ({ page }) => {
  // Homepage aufrufen
  await page.goto("/");

  // Auf den Volumes-Link klicken
  await page.getByRole("link", { name: "Volumes", exact: true }).click();

  // URL prüfen
  await expect(page).toHaveURL(/\/volumes/);

  // Inhalte der Volumes-Seite prüfen (z.B. Titel)
  await expect(
    page.getByRole("heading", { name: "Lord of the Rings", exact: true })
  ).toBeVisible();
  await expect(
    page.getByText(
      "The Lord of the Rings is an epic high-fantasy novel by English author and scholar J. R. R. Tolkien. Set in Middle-earth, intended to be Earth at some time in the distant past, the story began as a sequel to Tolkien's 1937 children's book The Hobbit, but eventually developed into a much larger work. Written in stages between 1937 and 1949, The Lord of the Rings is one of the best-selling books ever written, with over 150 million copies sold."
    )
  ).toBeVisible();
});
