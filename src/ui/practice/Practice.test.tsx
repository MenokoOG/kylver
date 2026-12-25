// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import type { RuneId } from "@/domain/content-schema";
import { emptyProgress, parseProgress, recordAnswer, recordCarved, serializeProgress, type Progress } from "@/domain/progress/progress";
import { sessionQuestions } from "@/domain/review/session";

import { content } from "../../../content";
import PracticePage from "../../app/practice/page";
import WritePage from "../../app/write/page";
import { progressStore } from "../progress/useProgress";
import { Writer } from "../writing/Writer";
import { Practice } from "./Practice";

const NOW = 1_800_000_000_000;

function save(progress: Progress) {
  window.localStorage.setItem("kylver.progress", serializeProgress(progress));
  progressStore.reload();
}
const carved = (...ids: RuneId[]) => ids.reduce((saved, id, at) => recordCarved(saved, id, NOW - 1000 + at), emptyProgress());
const saved = (): Progress => {
  const parsed = parseProgress(window.localStorage.getItem("kylver.progress") ?? "");
  if (!parsed.ok) throw new Error("nothing saved");
  return parsed.progress;
};
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const letter = (id: RuneId) => content.runes.find((rune) => rune.id === id)?.transliteration ?? "";

beforeEach(() => {
  vi.spyOn(Date, "now").mockReturnValue(NOW);
  window.localStorage.clear();
  progressStore.reload();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

test("with nothing carved, practice points back to the stone", () => {
  render(<Practice runes={content.runes} />);
  expect(screen.getByRole("link", { name: "Go to the stone" }).getAttribute("href")).toBe("/");
});

test("before the browser has read progress, the page says it's loading", () => {
  expect(renderToStaticMarkup(<PracticePage />)).toContain("Loading your progress.");
});

test("a review asks every due rune, keeps score and moves right answers a day out", () => {
  save(carved("fehu", "uruz"));
  render(<Practice runes={content.runes} />);
  expect(screen.getByRole("status").textContent).toBe("2 of your 2 carved runes are due for review.");

  click("Start review");
  const [first, second] = sessionQuestions(["fehu", "uruz"], content.runes);
  if (!first || !second) throw new Error("expected 2 questions");
  click(letter("fehu"));
  click("Continue");
  const wrong = second.options.findIndex((id) => id !== "uruz") + 1;
  click(new RegExp(`Rune choice ${wrong}:`));
  click("Continue");

  expect(screen.getByRole("status").textContent).toBe("1 of 2 right.");
  expect(saved().reviews.fehu).toEqual({ step: 1, dueAt: NOW + 24 * 60 * 60 * 1000 });
  expect(saved().reviews.uruz).toEqual({ step: 0, dueAt: NOW });

  click("Done");
  expect(screen.getByRole("status").textContent).toBe("1 of your 2 carved runes is due for review.");
});

test("with nothing due, it says when the next review is and still lets you practice", () => {
  save(recordAnswer(carved("fehu"), "fehu", true, NOW));
  render(<Practice runes={content.runes} />);
  expect(screen.getByRole("status").textContent).toBe("Nothing is due. The next review is in 1 day.");

  click("Practice anyway");
  click(letter("fehu"));
  click("Continue");
  expect(screen.getByRole("status").textContent).toBe("1 of 1 right.");
  // Early practice leaves the schedule alone.
  expect(saved().reviews.fehu).toEqual({ step: 1, dueAt: NOW + 24 * 60 * 60 * 1000 });
});

test("a review three days out is counted in days", () => {
  const early = NOW - 2 * 86_400_000;
  const twice = recordAnswer(recordAnswer(recordCarved(emptyProgress(), "fehu", early), "fehu", true, early), "fehu", true, NOW);
  save(twice);
  render(<Practice runes={content.runes} />);
  expect(screen.getByRole("status").textContent).toBe("Nothing is due. The next review is in 3 days.");
});

test("the writer spells a word in runes, links each to its lesson and names what it can't spell", () => {
  expect(renderToStaticMarkup(<WritePage />)).toContain("Write in runes");
  render(<Writer runes={content.runes} />);
  fireEvent.change(screen.getByLabelText("Your word or name"), { target: { value: "Thor 9" } });

  const word = screen.getByRole("list", { name: "Word 1 in runes" });
  expect([...word.querySelectorAll("a")].map((link) => link.getAttribute("href"))).toEqual(["/rune/thurisaz", "/rune/othala", "/rune/raidho"]);
  expect(screen.getByRole("status").textContent).toBe("No rune for: 9");
});
