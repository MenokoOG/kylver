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

for (const scheme of ["light", "dark"] as const) {
  test(`the nine worlds and the vegvísir pass the scan in ${scheme}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/lore");
    await page.getByRole("link", { name: /The nine worlds/ }).click();
    await expect(page.getByRole("heading", { level: 2, name: "Nithavellir" })).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath(`realms-${scheme}.png`) });

    await page.goto("/vegvisir");
    await expect(page.getByRole("img", { name: /eight arms/ })).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
    await expect(page.locator("html")).toHaveAttribute("data-theme", scheme);
    await page.screenshot({ path: testInfo.outputPath(`vegvisir-${scheme}.png`) });
  });
}

test("a rune's talk page opens from its lesson, rests without a budget store, and passes the scan", async ({ page }, testInfo) => {
  await page.goto("/rune/fehu");
  await page.getByRole("link", { name: "Talk with this rune" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Talk with Fehu" })).toBeVisible();
  await expect(page.getByText("Fehu's voice is quiet for now. Here are its words from the lesson.")).toBeVisible();
  const words = page.getByRole("region", { name: "Fehu, in its own words" });
  await expect(words.getByText("Wealth is a comfort to everyone,")).toBeAttached();
  const first = await words.locator("[data-effect]").first().getAttribute("data-effect");
  await words.getByRole("button", { name: "Write it again" }).click();
  await expect(words.locator("[data-effect]").first()).not.toHaveAttribute("data-effect", first ?? "");
  // Nothing is sent anywhere while the voice rests, so the AI and privacy notes stay off the page.
  await expect(page.getByText("An AI plays the rune")).toHaveCount(0);
  await expect(page.getByText("Your messages go to Anthropic")).toHaveCount(0);
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath("speak.png"), fullPage: true });
});
