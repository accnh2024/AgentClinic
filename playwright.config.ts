import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";
process.env.DATABASE_URL = "file:./playwright.db";

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  use: { baseURL },
  webServer: {
    command: "prisma migrate reset --force --skip-generate && npm run dev -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    timeout: 120000,
  },
  projects: [375, 1280].map(width => ({
    name: `chromium-${width}`,
    use: { viewport: { width, height: 812 } },
  })),
});
