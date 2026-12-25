import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.KYLVER_TEST_PORT ?? 3100);
const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "tests",
  forbidOnly: isCI,
  retries: 0,
  reporter: isCI ? "github" : "list",
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${PORT}`,
    // Waits for the server's own message. A url check hangs for 2 minutes on WSL with
    // mirrored networking, where a closed 127.0.0.1 port times out instead of refusing.
    wait: { stdout: /Ready in/ },
  },
});
