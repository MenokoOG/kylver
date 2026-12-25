import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectAccessible(page: Page) {
  expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
}

test.describe("on a device set to dark", () => {
  test.use({ colorScheme: "dark" });

  test("every kind of screen opens dark and passes the scan", async ({ page }, testInfo) => {
    // Many pages and scans in one test, beside the long carving test.
    test.setTimeout(180_000);
    await page.addInitScript(() => {
      const progress = { version: 1, carved: ["fehu", "ansuz"], reviews: { fehu: { step: 0, dueAt: 1 } }, readingTests: [] };
      window.localStorage.setItem("kylver.progress", JSON.stringify(progress));
    });
    for (const [path, name] of [["/", "home"], ["/rune/ansuz", "rune"], ["/gods/odinn", "god"], ["/write", "write"], ["/bindrunes", "bindrunes"], ["/progress", "progress"]] as const) {
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await expectAccessible(page);
      await page.screenshot({ path: testInfo.outputPath(`dark-${name}.png`) });
    }

    await page.goto("/rune/ansuz");
    await page.getByRole("button", { name: "Next" }).click();
    await expectAccessible(page);
    await page.getByRole("button", { name: "Next" }).click();
    await expectAccessible(page);

    await page.goto("/practice");
    await page.getByRole("button", { name: "Start review" }).click();
    await page.getByRole("button", { name: "f", exact: true }).click();
    await expectAccessible(page);
  });

  test("choosing light sticks across pages and reloads", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Dark" }).click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.goto("/gods");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.getByRole("button", { name: "Dark" })).toHaveAttribute("aria-pressed", "false");
  });
});

test("on a device set to light, the switch turns the mirror on", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expectAccessible(page);
});
