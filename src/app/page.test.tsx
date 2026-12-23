import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import HomePage from "./page";

test("the home page names the app and says what it teaches", () => {
  const html = renderToStaticMarkup(<HomePage />);

  expect(html).toContain("<h1>Kylver</h1>");
  expect(html).toContain("Learn to read the Elder Futhark.");
});
