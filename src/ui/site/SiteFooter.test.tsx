// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { SiteFooter } from "./SiteFooter";

afterEach(cleanup);

test("the footer names the maker and links to the docs, his site, GitHub and the source", () => {
  render(<SiteFooter />);
  const footer = screen.getByRole("contentinfo");
  expect(footer.textContent).toContain("Lawrence Jefferson II, Menoko OG");
  expect(footer.textContent).toContain("Apache 2.0");
  const links = within(screen.getByRole("navigation", { name: "Maker" })).getAllByRole("link");
  expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
    ["Docs", "/docs"],
    ["Menoko OG's site", "https://ljefferson-menoko-site.netlify.app"],
    ["GitHub", "https://github.com/MenokoOG"],
    ["Source code", "https://github.com/MenokoOG/kylver"],
  ]);
});
