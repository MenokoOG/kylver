import AxeBuilder from "@axe-core/playwright";
import { expect, test, type CDPSession, type Locator, type Page } from "@playwright/test";

import { content } from "../content/index.ts";
import { piecesOf } from "../src/domain/strokes/pieces.ts";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

async function expectAccessible(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  expect(results.violations).toEqual([]);
}

/** Draws the rune with a finger on the phone project and a mouse on the desktop one. */
async function draw(page: Page, surface: Locator, strokes: readonly (readonly (readonly [number, number])[])[], touch: CDPSession | null) {
  await surface.scrollIntoViewIfNeeded();
  const box = await surface.boundingBox();
  if (box === null) throw new Error("no carving stone");
  const at = ([x, y]: readonly [number, number]) => ({ x: box.x + (x / 100) * box.width, y: box.y + (y / 100) * box.height });

  for (const stroke of strokes) {
    const [first, ...rest] = stroke.map(at);
    if (!first) continue;
    if (touch) await touch.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [first] });
    else {
      await page.mouse.move(first.x, first.y);
      await page.mouse.down();
    }
    let from = first;
    for (const to of rest) {
      for (let step = 1; step <= 8; step += 1) {
        const point = { x: from.x + ((to.x - from.x) * step) / 8, y: from.y + ((to.y - from.y) * step) / 8 };
        if (touch) await touch.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point] });
        else await page.mouse.move(point.x, point.y);
      }
      from = to;
    }
    if (touch) await touch.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    else await page.mouse.up();
  }
}

test("a new learner carves every written rune and reads alu", async ({ page, isMobile }, testInfo) => {
  test.setTimeout(300_000);
  const touch = isMobile ? await page.context().newCDPSession(page) : null;
  const next = page.getByRole("button", { name: "Next" });
  const shot = (name: string) => page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: true });

  await page.goto("/");
  await shot("stone-new");

  for (const rune of content.runes) {
    await page.getByRole("link", { name: `${rune.id}, not carved yet` }).click();
    await expect(page.getByRole("heading", { level: 1, name: rune.id })).toBeVisible();
    await expectAccessible(page);
    await next.click();

    const surface = page.getByRole("img", { name: /Carving stone/ });
    await expectAccessible(page);
    const scrolled = await page.evaluate(() => window.scrollY);
    await surface.scrollIntoViewIfNeeded();
    await draw(page, surface, rune.strokes, touch);
    await expect(page.getByText("Carved.", { exact: true })).toBeVisible();
    // Drawing downwards must not have scrolled the page.
    expect(Math.abs((await page.evaluate(() => window.scrollY)) - scrolled)).toBeLessThan(200);
    await shot(`${rune.id}-carved`);

    await next.click();
    await expectAccessible(page);
    await shot(`${rune.id}-story`);
    await next.click();
    await expectAccessible(page);
    await next.click();
    // "alu" is read in the laguz scene, by which point all three of its runes are carved.
    if (rune.id === "laguz") {
      for (const sound of ["a", "l", "u"]) await page.getByRole("button", { name: sound, exact: true }).click();
      await expect(page.getByText("You read it: alu.")).toBeVisible();
      await expectAccessible(page);
      await shot("alu");
    }
    if (rune !== content.runes.at(-1)) await page.getByRole("link", { name: "Return to the stone" }).click();
  }

  await page.getByRole("link", { name: "Return to the stone" }).click();
  await expect(page.getByText(`${content.runes.length} of 24 carved.`)).toBeVisible();
  await shot("stone-carved");
  await page.reload();
  await expect(page.getByText(`${content.runes.length} of 24 carved.`)).toBeVisible();
});

test("a rune's other form is shown with its source and can be carved", async ({ page, isMobile }) => {
  const touch = isMobile ? await page.context().newCDPSession(page) : null;
  for (const rune of content.runes.filter(({ variants }) => variants.length > 0)) {
    const [variant] = rune.variants;
    if (variant === undefined) throw new Error("no variant");
    await page.goto(`/rune/${rune.id}`);
    await expect(page.getByRole("img", { name: new RegExp(`^Another form of ${rune.id}`) })).toHaveCount(rune.variants.length);
    await expect(page.getByText(rune.variantNote?.text ?? "no note")).toBeVisible();
    await expectAccessible(page);

    await page.getByRole("button", { name: "Next" }).click();
    await draw(page, page.getByRole("img", { name: /Carving stone/ }), variant, touch);
    await expect(page.getByText("Carved.", { exact: true })).toBeVisible();
  }
});

test("a rune can be carved by keyboard alone", async ({ page }) => {
  const rune = content.runes[0];
  if (!rune) throw new Error("no runes");
  const press = async (name: string) => {
    const button = page.getByRole("button", { name, exact: true });
    await button.focus();
    await page.keyboard.press("Enter");
  };

  await page.goto(`/rune/${rune.id}`);
  await press("Next");
  await expect(page.getByRole("heading", { level: 2, name: "Carve" })).toBeFocused();
  await press("Stroke buttons");
  for (const { name } of piecesOf(rune.strokes)) await press(name);
  await expect(page.getByText("Carved.", { exact: true })).toBeVisible();
  await expectAccessible(page);
  await press("Next");
  await expect(page.getByRole("heading", { level: 2, name: "Story" })).toBeFocused();
});
