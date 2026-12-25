// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test } from "vitest";

import { emptyProgress, recordCarved, serializeProgress } from "@/domain/progress/progress";
import type { RuneId } from "@/domain/content-schema";

import { content } from "../../../content";
import { progressStore } from "../progress/useProgress";
import { SiteNav } from "../site/SiteNav";
import { NextStep } from "./NextStep";

function save(ids: readonly RuneId[]) {
  const progress = ids.reduce((saved, id) => recordCarved(saved, id, 1), emptyProgress());
  window.localStorage.setItem("kylver.progress", serializeProgress(progress));
  progressStore.reload();
}

beforeEach(() => {
  window.localStorage.clear();
  progressStore.reload();
});
afterEach(cleanup);

test("a new learner is sent to the first rune", () => {
  render(<NextStep runes={content.runes} />);
  expect(screen.getByRole("link", { name: "Start with fehu" }).getAttribute("href")).toBe("/rune/fehu");
});

test("the next step skips what's carved, whatever order it was carved in", () => {
  save(["uruz", "fehu"]);
  render(<NextStep runes={content.runes} />);
  expect(screen.getByRole("link", { name: "Next rune: thurisaz" })).toBeDefined();
  expect(screen.getByRole("link", { name: "2 runes are due for review" }).getAttribute("href")).toBe("/practice");
});

test("one due rune is counted in the singular", () => {
  save(["fehu"]);
  render(<NextStep runes={content.runes} />);
  expect(screen.getByRole("link", { name: "1 rune is due for review" })).toBeDefined();
});

test("with every rune carved there is nothing left to offer", () => {
  save(content.runes.map(({ id }) => id));
  render(<NextStep runes={content.runes} />);
  expect(screen.getByRole("status").textContent).toBe("Every rune is carved.");
});

test("the site menu reaches every part of the app", () => {
  render(<SiteNav />);
  const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
  expect(links).toEqual(["/", "/", "/practice", "/write", "/bindrunes", "/gods", "/lore", "/realms", "/tutor", "/progress", "/docs"]);
});
