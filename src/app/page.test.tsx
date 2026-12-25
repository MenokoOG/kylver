import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import HomePage from "./page";

test("the home page names the app and says what it teaches", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain('<h1><span class="hidden">Kylver</span>');
  expect(html).toContain('<span class="hidden">Learn to read the Elder Futhark.</span>');
});

test("the home page offers the first rune, the gods and the lore", () => {
  const html = renderToStaticMarkup(<HomePage />);
  expect(html).toContain("Start with fehu");
  expect(html).toContain('href="/gods"');
  expect(html).toContain('href="/lore"');
});
