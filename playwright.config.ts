import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e", // nur diesen Ordner nach Tests durchsuchen
  use: {
    headless: true,
    baseURL: "http://localhost:3000",
  },
});
