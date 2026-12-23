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
