import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectAccessible(page: Page) {
  expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
}

test("a learner with carved runes is told what's due and reviews it", async ({ page }) => {
  await page.goto("/practice");
  await expect(page.getByText("Practice starts once a rune is carved.")).toBeVisible();
  await expectAccessible(page);

  await page.evaluate(() => {
    const now = Date.now();
    const progress = { version: 1, carved: ["fehu"], reviews: { fehu: { step: 0, dueAt: now - 1000 } }, readingTests: [] };
    window.localStorage.setItem("kylver.progress", JSON.stringify(progress));
  });
  await page.goto("/");
  await page.getByRole("link", { name: "1 rune is due for review" }).click();
  await expect(page.getByText("1 of your 1 carved rune is due for review.")).toBeVisible();

  await page.getByRole("button", { name: "Start review" }).click();
  await expectAccessible(page);
  await page.getByRole("button", { name: "f", exact: true }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByText("1 of 1 right.")).toBeVisible();
  await page.getByRole("button", { name: "Done" }).click();
  await expect(page.getByText("Nothing is due. The next review is in 1 day.")).toBeVisible();
  await expectAccessible(page);
});

test("a word typed on the write page appears in runes", async ({ page }) => {
  await page.goto("/write");
  await page.getByLabel("Your word or name").fill("alu");
  await expect(page.getByRole("list", { name: "Word 1 in runes" }).getByRole("link")).toHaveCount(3);
  await expectAccessible(page);
  await page.getByRole("link", { name: "laguz, the sound l" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "laguz" })).toBeVisible();
});

test("progress can be downloaded, cleared and brought back from the file", async ({ page }, testInfo) => {
  await page.goto("/progress");
  await page.evaluate(() => {
    const progress = { version: 1, carved: ["fehu", "uruz"], reviews: {}, readingTests: [] };
    window.localStorage.setItem("kylver.progress", JSON.stringify(progress));
  });
  await page.reload();
  await expect(page.getByText("2 of 24 runes carved.")).toBeVisible();
  await expectAccessible(page);

  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download my progress" }).click();
  const file = testInfo.outputPath("kylver-progress.json");
  await (await download).saveAs(file);

  await page.getByRole("button", { name: "Clear my progress" }).click();
  await page.getByRole("button", { name: "Yes, clear everything" }).click();
  await expect(page.getByText("Progress cleared.")).toBeVisible();

  await page.getByLabel("Choose a progress file").setInputFiles(file);
  await page.getByRole("button", { name: "Use the file" }).click();
  await expect(page.getByText("Progress restored from the file.")).toBeVisible();
  await page.goto("/");
  await expect(page.getByText("2 of 24 carved.")).toBeVisible();
});

test("a bindrune can be read, built and saved as SVG and PNG", async ({ page }, testInfo) => {
  await page.goto("/bindrunes");
  await expectAccessible(page);
  await page.screenshot({ path: testInfo.outputPath("bindrune-quiz.png"), fullPage: true });
  await page.getByRole("group", { name: "Runes to choose from" }).getByRole("button", { name: "tiwaz" }).click();
  await page.getByRole("button", { name: "Check" }).click();
  await expect(page.getByText("Right. It holds tiwaz.")).toBeVisible();

  await page.getByRole("button", { name: "Add gebo" }).click();
  await page.getByRole("button", { name: "Add ansuz" }).click();
  await expect(page.getByRole("img", { name: "Your bindrune of gebo, ansuz" })).toBeVisible();
  await expectAccessible(page);
  await page.screenshot({ path: testInfo.outputPath("bindrune-built.png"), fullPage: true });

  for (const kind of ["SVG", "PNG"]) {
    const download = page.waitForEvent("download");
    await page.getByRole("button", { name: `Save as ${kind}` }).click();
    expect((await download).suggestedFilename()).toBe(`bindrune-gebo-ansuz-stacked.${kind.toLowerCase()}`);
  }
});
