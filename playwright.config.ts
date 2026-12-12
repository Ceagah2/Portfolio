import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4173";
export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  reporter: "list",
  webServer: { command: "node scripts/preview.mjs", url: baseURL },
  use: {
    baseURL,
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    trace: "retain-on-failure",
  },
});
