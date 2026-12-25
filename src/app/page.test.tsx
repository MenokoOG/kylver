import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import HomePage from "./page";

test("the home page names the app and says what it teaches", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain("<h1>Kylver</h1>");
  expect(html).toContain("Learn to read the Elder Futhark.");
});

test("the home page offers the first rune, the gods and the lore", () => {
  const html = renderToStaticMarkup(<HomePage />);
  expect(html).toContain("Start with fehu");
  expect(html).toContain('href="/gods"');
  expect(html).toContain('href="/lore"');
});
