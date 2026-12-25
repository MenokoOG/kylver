import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

// The test server has no API key, so the tutor rests: it finds passages and calls no AI.
for (const scheme of ["light", "dark"] as const) {
  test(`the tutor opens from the menu, shows the passages for a question, and passes the scan in ${scheme}`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await page.emulateMedia({ colorScheme: scheme });
    await page.goto("/");
    await page.getByRole("navigation", { name: "Site" }).getByRole("link", { name: "Tutor" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Ask the tutor" })).toBeVisible();
    await expect(page.getByText("The tutor's AI is resting, so nothing is sent to an AI.", { exact: false })).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);

    await page.getByLabel("Ask about the runes").fill("What does ansus mean?");
    await page.getByRole("button", { name: "Ask" }).click();
    const answers = page.getByRole("list", { name: "Your questions and the answers" });
    await expect(answers.getByText("Meaning: God, speech. Communication; inspiration.")).toBeVisible();
    await expect(answers.getByText("modern").first()).toBeVisible();
    await expect(answers.getByText("Lawrence Jefferson II, Elder Futhark Academy rune data (2026)").first()).toBeVisible();
    await expect(answers.getByText("The rune poems are much later than the Elder Futhark.").first()).toBeVisible();
    expect((await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze()).violations).toEqual([]);
    // Nothing may be wider than a phone's screen.
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath(`tutor-${scheme}.png`), fullPage: true });

    await page.getByLabel("Ask about the runes").fill("xqzv blorp");
    await page.getByRole("button", { name: "Ask" }).click();
    await expect(answers.getByText("I couldn't find anything in Kylver's content about that.", { exact: false })).toBeVisible();

    await answers.getByRole("link", { name: "See it in Kylver" }).first().click();
    await expect(page.getByRole("heading", { level: 1 }).first()).toContainText(/ansuz/i);
    expect(errors).toEqual([]);
  });
}

test("the tutor routes rest without a key and turn away what they can't read", async ({ request }) => {
  expect(await (await request.get("/api/tutor/status")).json()).toEqual({ available: false });
  const answer = await request.post("/api/tutor", { data: { turns: [], message: "How old is the vegvísir?" } });
  expect(answer.status()).toBe(200);
  expect(answer.headers()["cache-control"]).toBe("no-store");
  const events = (await answer.text()).split("\n").filter(Boolean).map((line) => JSON.parse(line) as { type: string; sources?: { id: string }[] });
  expect(events.map(({ type }) => type)).toEqual(["sources", "resting"]);
  expect(events[0]?.sources?.[0]?.id).toMatch(/^article:vegvisir:/);
  expect((await request.post("/api/tutor", { data: { message: "" } })).status()).toBe(400);
  expect((await request.get("/api/tutor")).status()).toBe(405);
});
