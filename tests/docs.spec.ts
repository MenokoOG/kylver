import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const scheme of ["light", "dark"] as const) {
  test(`the docs open from the menu, read page to page, and pass the scan in ${scheme}`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Site" }).getByRole("link", { name: "Docs" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Docs" })).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);

    await page.getByRole("link", { name: /Getting started/ }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Getting started" })).toBeVisible();
    await expect(page.getByText("npm run dev")).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
    // Nothing may be wider than a phone's screen.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`docs-${scheme}.png`), fullPage: true });

    // A link written as a file name in the markdown leads to that page on the site.
    await page.getByRole("main").getByRole("link", { name: "Architecture" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Architecture" })).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    await page.getByRole("link", { name: /^Next: / }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Rune voices and the budget gate" })).toBeVisible();
    await page.getByRole("contentinfo").getByRole("link", { name: "Docs" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Docs" })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
