import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "./tests",
  reporter: "list",
  use: { baseURL: "http://localhost:3000" },
  webServer: { command: "pnpm start", url: "http://localhost:3000", reuseExistingServer: true },
})
