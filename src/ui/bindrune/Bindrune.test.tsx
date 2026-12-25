// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { CHALLENGES } from "@/domain/bindrune/quiz";

import { content } from "../../../content";
import BindrunesPage from "../../app/bindrunes/page";
import { BindruneBuilder } from "./BindruneBuilder";
import { BindruneQuiz } from "./BindruneQuiz";
import * as download from "./download";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const status = () => screen.getByRole("status").textContent;

test("the page has a part for reading and a part for building, and says the shapes are modern", () => {
  const html = renderToStaticMarkup(<BindrunesPage />);
  expect(html).toContain("<h2>Read one</h2>");
  expect(html).toContain("<h2>Build one</h2>");
  expect(html).toContain("None is a copy of a find.");
});

test("a bindrune is read only when every rune is named; one miss fails", () => {
  render(<BindruneQuiz runes={content.runes} />);
  expect(screen.getByRole("button", { name: "Check" })).toHaveProperty("disabled", true);

  CHALLENGES.forEach(({ runeIds, options }, at) => {
    const answers = [...new Set(runeIds)];
    // The second one is answered with a rune missing, then with one picked and unpicked.
    const picks = at === 1 ? answers.slice(1) : answers;
    for (const id of picks) click(id);
    if (at === 2) {
      const wrong = options.find((id) => !runeIds.includes(id)) ?? "";
      click(wrong);
      click(wrong);
    }
    click("Check");
    expect(status()).toBe(`${at === 1 ? "Not quite." : "Right."} It holds ${answers.join(" and ")}.`);
    click("Continue");
  });

  expect(status()).toBe(`${CHALLENGES.length - 1} of ${CHALLENGES.length} read with every rune named.`);
  click("Read them again");
  expect(screen.getByText(/Bindrune 1 of/)).toBeDefined();
});

test("building needs two runes, takes four at most, and can be undone and cleared", () => {
  render(<BindruneBuilder runes={content.runes} />);
  expect(status()).toBe("No runes picked yet.");
  click("Add tiwaz");
  expect(screen.queryByRole("img", { name: /Your bindrune/ })).toBeNull();

  click("Add tiwaz");
  expect(screen.getByRole("img", { name: "Your bindrune of tiwaz, tiwaz" })).toBeDefined();
  expect(screen.getByText("modern")).toBeDefined();

  click("Add gebo");
  click("Add ansuz");
  expect(screen.getByRole("button", { name: "Add fehu" })).toHaveProperty("disabled", true);
  click("Undo");
  expect(status()).toBe("Picked: tiwaz, tiwaz, gebo.");
  click("Clear");
  expect(status()).toBe("No runes picked yet.");
});

test("the mode changes the shape, and both downloads carry the same deterministic SVG", async () => {
  const svgs: string[] = [];
  vi.spyOn(download, "downloadSvg").mockImplementation((svg, name) => void svgs.push(`${name}:${svg}`));
  const png = vi.spyOn(download, "downloadPng").mockResolvedValue(false);
  render(<BindruneBuilder runes={content.runes} />);
  click("Add hagalaz");
  click("Add raidho");

  click("Save as SVG");
  click("Ligature");
  expect(screen.getByText("Neighbors share a stave, left to right.")).toBeDefined();
  click("Save as SVG");
  click("Stacked");
  click("Save as SVG");

  expect(svgs[0]?.startsWith("bindrune-hagalaz-raidho-stacked:<svg")).toBe(true);
  expect(svgs[1]?.startsWith("bindrune-hagalaz-raidho-ligature:<svg")).toBe(true);
  expect(svgs[2]).toBe(svgs[0]);
  expect(svgs[0]).toContain("A modern bindrune of hagalaz, raidho, made with Kylver");

  click("Save as PNG");
  await waitFor(() => expect(screen.getByRole("alert").textContent).toContain("couldn't make the PNG"));
  expect(png.mock.calls[0]?.[0]).toBe(svgs[0]?.split(":").slice(1).join(":"));
});

test("an SVG download is a link to the file's own text", () => {
  const clicked: HTMLAnchorElement[] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    clicked.push(this);
  });
  download.downloadSvg("<svg/>", "mine");
  expect(clicked[0]?.download).toBe("mine.svg");
  expect(decodeURIComponent(clicked[0]?.href.split(",")[1] ?? "")).toBe("<svg/>");
});
