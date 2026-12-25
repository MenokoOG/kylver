import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("the home page loads and names the app", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Kylver");
  await expect(page.getByRole("heading", { level: 1, name: "Kylver" })).toBeVisible();
});

test("the home page has no automated WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/");

  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  expect(results.violations).toEqual([]);
});

test("the gods and lore pages link to each other and to the runes, and pass the scan", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Site" }).getByRole("link", { name: "Gods" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Gods" })).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);

  await page.getByRole("link", { name: /Tyr/ }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Tyr" })).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);

  await page.getByRole("link", { name: "Tyr, Oaths, and Tiwaz" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Tyr, Oaths, and Tiwaz" })).toBeVisible();
  expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);

  await page.getByRole("link", { name: "tiwaz" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "tiwaz" })).toBeVisible();
});

test("a rune's talk page opens from its lesson, rests without a budget store, and passes the scan", async ({ page }, testInfo) => {
  await page.goto("/rune/fehu");
  await page.getByRole("link", { name: "Talk with this rune" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Talk with Fehu" })).toBeVisible();
  await expect(page.getByText("Fehu is resting right now. The lessons still work.")).toBeVisible();
  await expect(page.getByText("An AI plays the rune")).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath("speak.png"), fullPage: true });
});
