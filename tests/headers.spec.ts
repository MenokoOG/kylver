import { expect, test } from "@playwright/test";

const PAGES = ["/", "/rune/fehu", "/rune/ansuz/speak", "/practice", "/write", "/bindrunes", "/gods", "/realms", "/vegvisir", "/progress", "/tutor", "/docs", "/docs/architecture"];

test("pages and routes carry the security headers", async ({ request }) => {
  for (const path of ["/", "/rune/fehu", "/api/health", "/no-such-page"]) {
    const headers = (await request.get(path)).headers();
    expect(headers["content-security-policy"], path).toContain("default-src 'self'");
    expect(headers["content-security-policy"], path).not.toContain("unsafe-eval");
    expect(headers["strict-transport-security"], path).toContain("max-age=63072000");
    expect(headers["x-content-type-options"], path).toBe("nosniff");
    expect(headers["x-frame-options"], path).toBe("DENY");
    expect(headers["referrer-policy"], path).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"], path).toBeUndefined();
  }
});

test("no screen breaks the content security policy", async ({ page }) => {
  test.setTimeout(120_000);
  const broken: string[] = [];
  page.on("console", (message) => {
    if (/content security policy/i.test(message.text())) broken.push(message.text());
  });
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(`Content Security Policy: ${event.violatedDirective} blocked ${event.blockedURI}`);
    });
  });
  for (const path of PAGES) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
  }
  // The dark theme is set by an inline script in the head, so it proves inline scripts still run.
  await page.goto("/");
  await page.getByRole("button", { name: /dark/i }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(broken).toEqual([]);
});

test("every page ends with the maker's footer", async ({ page }) => {
  for (const path of ["/", "/rune/fehu", "/gods"]) {
    await page.goto(path);
    const footer = page.getByRole("contentinfo");
    await expect(footer).toContainText("Lawrence Jefferson II, Menoko OG");
    await expect(footer.getByRole("link", { name: "Menoko OG's site" })).toHaveAttribute("href", "https://ljefferson-menoko-site.netlify.app");
    await expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", "https://github.com/MenokoOG");
  }
});

test("with motion allowed, the landing text gathers from smoke and runes float behind it", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Kylver" })).toBeVisible();
  const lastLetter = page.locator("main p span[aria-hidden] span span").last();
  await expect(lastLetter).toHaveCSS("opacity", "1", { timeout: 10_000 });
  await expect(lastLetter).toHaveCSS("filter", /^(none|blur\(0px\))$/);
  const field = page.locator("[data-floating-runes]");
  await expect(field.locator("svg")).toHaveCount(24);
  await expect(field).toHaveCSS("pointer-events", "none");
  expect(await field.locator("svg").first().evaluate((rune) => getComputedStyle(rune).animationName)).not.toBe("none");
  // Nothing floating may sit in the way of the first rune on the stone.
  await page.getByRole("link", { name: /fehu/i }).first().click();
  await expect(page).toHaveURL(/\/rune\/fehu/);
});

test("with reduced motion, the landing text is simply there and nothing drifts", async ({ page }) => {
  await page.goto("/");
  const firstLetter = page.locator("main h1 span[aria-hidden] span span").first();
  await expect(firstLetter).toHaveCSS("opacity", "1");
  expect(await page.locator("[data-floating-runes] svg").first().evaluate((rune) => getComputedStyle(rune).animationName)).toBe("none");
});
