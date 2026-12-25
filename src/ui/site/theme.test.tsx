// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { content } from "../../../content";
import { RuneHero } from "./RuneHero";
import { SiteNav } from "./SiteNav";
import { THEME_KEY, THEME_SCRIPT } from "./theme";

const root = document.documentElement;
const run = () => new Function(THEME_SCRIPT)();
const prefersDark = (matches: boolean) => vi.stubGlobal("matchMedia", () => ({ matches }));

beforeEach(() => {
  window.localStorage.clear();
  delete root.dataset.theme;
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

test("with no saved choice, the page follows the device", () => {
  prefersDark(true);
  run();
  expect(root.dataset.theme).toBe("dark");
  prefersDark(false);
  run();
  expect(root.dataset.theme).toBe("light");
});

test("a saved choice wins over the device, and a bad saved value is ignored", () => {
  prefersDark(true);
  window.localStorage.setItem(THEME_KEY, "light");
  run();
  expect(root.dataset.theme).toBe("light");
  window.localStorage.setItem(THEME_KEY, "<script>");
  run();
  expect(root.dataset.theme).toBe("dark");
});

test("a browser that refuses storage still gets a theme", () => {
  prefersDark(true);
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  run();
  expect(root.dataset.theme).toBe("dark");
});

test("the switch turns dark on and off and remembers it", () => {
  render(<SiteNav />);
  const button = screen.getByRole("button", { name: "Dark" });
  expect(button.getAttribute("aria-pressed")).toBe("false");

  fireEvent.click(button);
  expect(root.dataset.theme).toBe("dark");
  expect(button.getAttribute("aria-pressed")).toBe("true");
  expect(window.localStorage.getItem(THEME_KEY)).toBe("dark");

  fireEvent.click(button);
  expect(root.dataset.theme).toBe("light");
  expect(window.localStorage.getItem(THEME_KEY)).toBe("light");
});

test("the switch still works when the choice can't be saved", () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("full");
  });
  render(<SiteNav />);
  fireEvent.click(screen.getByRole("button", { name: "Dark" }));
  expect(root.dataset.theme).toBe("dark");
});

test("the hero spells the name with the six runes for k, y, l, v, e and r, and mirrors them", () => {
  const { container } = render(<RuneHero runes={content.runes} />);
  expect(screen.getByRole("img", { name: /Kylver, written in runes/ })).toBeDefined();
  const strokes = (id: string) => content.runes.find((rune) => rune.id === id)?.strokes.length ?? 0;
  const once = ["kenaz", "jera", "laguz", "wunjo", "ehwaz", "raidho"].reduce((sum, id) => sum + strokes(id), 0);
  expect(container.querySelectorAll("polyline")).toHaveLength(2 * once);
});
