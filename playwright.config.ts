import { defineConfig, devices } from "@playwright/test";

const PORT = 8797;

// Tests of the built site in a browser. Run `pnpm run build` first.
export default defineConfig({
  testDir: "test/browser",
  fullyParallel: true,
  outputDir: "node_modules/.cache/playwright",
  timeout: 10_000,
  expect: { timeout: 4000 },
  forbidOnly: Boolean(process.env.CI),
  reporter: "line",
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    {
      name: "desktop",
      testIgnore: ["layout.spec.ts", "smoke.spec.ts"],
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "phone",
      testIgnore: ["layout.spec.ts", "smoke.spec.ts"],
      use: { ...devices["Pixel 7"], viewport: { width: 360, height: 740 } },
    },
    // sets its own window sizes, and prints, which only Chromium can
    { name: "layout", testMatch: "layout.spec.ts", timeout: 30_000 },
    {
      name: "firefox",
      testMatch: "smoke.spec.ts",
      timeout: 30_000,
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      testMatch: "smoke.spec.ts",
      timeout: 30_000,
      use: { ...devices["Desktop Safari"] },
    },
  ],
  webServer: {
    command: `wrangler dev --port ${PORT}`,
    // not `url`: under WSL, asking a port nothing listens on can hang
    wait: { stdout: /Ready on/ },
  },
});
