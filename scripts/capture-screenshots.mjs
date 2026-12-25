// Takes the README screenshots from a running build. Usage: npm run build && npm run screenshots
import { spawn } from "node:child_process";
import { chromium, devices } from "@playwright/test";

const PORT = 3200;
const BASE = `http://127.0.0.1:${PORT}`;
const OUT = "docs/screenshots";
const DAY = 24 * 60 * 60 * 1000;
/** The README uses these. Anything else is skipped, so the folder holds no unused files. */
const USED = new Set([
  "stone-desktop", "stone-dark-desktop", "gods-desktop", "god-desktop",
  "rune-meet-dark-phone", "bindrune-dark-phone", "worlds-dark-desktop", "vegvisir-dark-desktop",
  "rune-meet-phone", "rune-carve-phone", "rune-story-phone", "practice-phone", "write-phone", "bindrune-phone",
]);
const CARVED = ["fehu", "uruz", "thurisaz", "ansuz", "raidho", "kenaz", "gebo", "wunjo", "hagalaz", "nauthiz", "laguz"];

/** A learner part of the way through: 11 runes carved, 3 of them due for review. */
function progress() {
  const now = Date.now();
  const reviews = Object.fromEntries(CARVED.map((id, at) => [id, { step: at < 3 ? 0 : 2, dueAt: at < 3 ? now - DAY : now + 5 * DAY }]));
  return JSON.stringify({ version: 1, carved: CARVED, reviews, readingTests: [] });
}

// Its own process group, so stopping it also stops the server that next starts underneath.
const server = spawn("node_modules/.bin/next", ["start", "--hostname", "127.0.0.1", "--port", String(PORT)], {
  stdio: ["ignore", "pipe", "inherit"],
  detached: true,
});
await new Promise((resolve, reject) => {
  server.stdout.on("data", (chunk) => String(chunk).includes("Ready in") && resolve(undefined));
  server.on("exit", () => reject(new Error("the server stopped before it was ready")));
});

const browser = await chromium.launch();
try {
  for (const [name, options] of [
    ["desktop", { viewport: { width: 1200, height: 800 } }],
    // A lower pixel ratio than a real phone keeps the files small.
    ["phone", { ...devices["Pixel 7"], deviceScaleFactor: 1.5 }],
  ]) {
    const context = await browser.newContext(options);
    await context.addInitScript((saved) => window.localStorage.setItem("kylver.progress", saved), progress());
    const page = await context.newPage();
    const shot = async (file) => {
      if (USED.has(`${file}-${name}`)) await page.screenshot({ path: `${OUT}/${file}-${name}.png` });
    };
    const next = () => page.getByRole("button", { name: "Next" }).click();

    await page.goto(`${BASE}/`);
    await page.getByText("11 of 24 carved.").waitFor();
    await shot("stone");

    await page.goto(`${BASE}/rune/ansuz`);
    await shot("rune-meet");
    await next();
    await shot("rune-carve");
    await next();
    await shot("rune-story");

    await page.goto(`${BASE}/practice`);
    await page.getByRole("button", { name: "Start review" }).click();
    await shot("practice");

    await page.goto(`${BASE}/write`);
    await page.getByLabel("Your word or name").fill("kylver stone");
    await shot("write");

    await page.goto(`${BASE}/bindrunes`);
    for (const rune of ["gebo", "ansuz"]) await page.getByRole("button", { name: `Add ${rune}` }).click();
    await page.getByRole("img", { name: /Your bindrune/ }).evaluate((shape) => shape.scrollIntoView({ block: "center" }));
    await shot("bindrune");

    await page.goto(`${BASE}/gods`);
    await shot("gods");
    await page.goto(`${BASE}/gods/odinn`);
    await shot("god");
    await page.goto(`${BASE}/lore/odinn-rune-ordeal`);
    await shot("lore");

    // The same learner with the dark mirror theme on.
    await page.goto(`${BASE}/`);
    await page.getByRole("button", { name: "Dark" }).click();
    await page.getByText("11 of 24 carved.").waitFor();
    await shot("stone-dark");
    await page.goto(`${BASE}/rune/ansuz`);
    await shot("rune-meet-dark");
    await page.goto(`${BASE}/bindrunes`);
    for (const rune of ["tiwaz", "tiwaz", "tiwaz"]) await page.getByRole("button", { name: `Add ${rune}` }).click();
    await page.getByRole("img", { name: /Your bindrune/ }).evaluate((shape) => shape.scrollIntoView({ block: "center" }));
    await shot("bindrune-dark");
    await page.goto(`${BASE}/realms`);
    await page.getByRole("img", { name: /tree with nine lights/ }).evaluate((tree) => tree.scrollIntoView({ block: "center" }));
    await shot("worlds-dark");
    await page.goto(`${BASE}/vegvisir`);
    await shot("vegvisir-dark");
    await context.close();
  }
} finally {
  await browser.close();
  process.kill(-server.pid);
}
console.log(`Screenshots written to ${OUT}.`);
process.exit(0);
