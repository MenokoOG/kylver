// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { emptyProgress, recordCarved, serializeProgress } from "@/domain/progress/progress";
import type { Rune } from "@/domain/content-schema";
import { recallQuestions } from "@/domain/scene/recall";
import { piecesOf } from "@/domain/strokes/pieces";

import { content } from "../../../content";
import { ProgressNotice } from "../progress/ProgressNotice";
import { progressStore } from "../progress/useProgress";
import { Stone } from "../stone/Stone";
import { Scene } from "./Scene";

function rune(id: string): Rune {
  const found = content.runes.find((entry) => entry.id === id);
  if (!found) throw new Error(`${id} isn't written`);
  return found;
}

const [uruz, ansuz, laguz] = [rune("uruz"), rune("ansuz"), rune("laguz")];

beforeEach(() => {
  window.localStorage.clear();
  progressStore.reload();
});
afterEach(cleanup);

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const says = (text: RegExp) => expect(screen.getAllByText(text).length).toBeGreaterThan(0);

function save(...ids: ("uruz" | "ansuz" | "laguz")[]) {
  const progress = ids.reduce((saved, id) => recordCarved(saved, id, 1), emptyProgress());
  window.localStorage.setItem("kylver.progress", serializeProgress(progress));
  progressStore.reload();
}

/** Draws on the carving stone. jsdom has no layout, so the stone is given a 100 by 100 box. */
function draw(strokes: readonly (readonly (readonly [number, number])[])[]) {
  const stone = screen.getByRole("img", { name: /Carving stone/ });
  vi.spyOn(stone, "getBoundingClientRect").mockReturnValue({ left: 0, top: 0, width: 100, height: 100 } as DOMRect);
  const at = (pointerId: number, [clientX, clientY]: readonly [number, number]) => ({ pointerId, button: 0, clientX, clientY });
  for (const [first, ...rest] of strokes) {
    if (!first) continue;
    fireEvent(stone, new PointerEvent("pointerdown", { bubbles: true, ...at(1, first) }));
    // A second finger is ignored.
    fireEvent(stone, new PointerEvent("pointerdown", { bubbles: true, ...at(2, first) }));
    for (const point of rest) fireEvent(stone, new PointerEvent("pointermove", { bubbles: true, ...at(1, point) }));
    fireEvent(stone, new PointerEvent("pointerup", { bubbles: true, ...at(1, rest.at(-1) ?? first) }));
  }
}

test("drawing the rune carves it and opens the way on", () => {
  render(<Scene rune={laguz} content={content} />);
  click("Next");
  expect(screen.getByRole("button", { name: "Next" })).toHaveProperty("disabled", true);

  draw([[[40, 95], [40, 5]]]);
  click("Show what's missing");
  says(/1 piece is missing/);
  click("Guide");
  click("Clear");
  draw(laguz.strokes);

  says(/^Carved\.$/);
  expect(screen.getByRole("button", { name: "Next" })).toHaveProperty("disabled", false);
});

test("the stroke buttons carve it too", () => {
  render(<Scene rune={ansuz} content={content} />);
  click("Next");
  click("Stroke buttons");
  const names = piecesOf(ansuz.strokes).map(({ name }) => name);
  const [first = ""] = names;
  click(first);
  click(first);
  names.forEach((name) => click(name));

  says(/^Carved\.$/);
});

test("the story shows the stanza, its date and any legend, and says when there is none", () => {
  save("uruz", "ansuz");
  const { unmount } = render(<Scene rune={ansuz} content={content} />);
  click("Next");
  click("Next");
  says(/much later than the oldest runes/);
  says(/Odin/);
  unmount();

  const { unmount: unmount2 } = render(<Scene rune={uruz} content={content} />);
  click("Next");
  click("Next");
  says(/Anglo-Saxon Rune Poem/);
  unmount2();

  render(<Scene rune={rune("isa")} content={content} />);
  click("Next");
  fireEvent.click(screen.getByRole("button", { name: "Stroke buttons" }));
  for (const { name } of piecesOf(rune("isa").strokes)) click(name);
  click("Next");
  says(/links no god or legend/);
});

test("the story links to the gods the data ties to the rune", () => {
  save("ansuz");
  render(<Scene rune={ansuz} content={content} />);
  click("Next");
  click("Next");
  expect(screen.getByRole("link", { name: "Odhinn (Odin)" }).getAttribute("href")).toBe("/gods/odinn");
  expect(screen.getByRole("link", { name: "Odin and the Rune-Ordeal" }).getAttribute("href")).toBe("/lore/odinn-rune-ordeal");
});

test("the first beat gives the meaning with its label and a source that has no pages", () => {
  render(<Scene rune={laguz} content={content} />);

  says(/Meaning: Water, flow/);
  says(/Elder Futhark Academy rune data \(2026\)$/);
});

test("recall marks answers and records them", () => {
  save("uruz", "ansuz", "laguz");
  render(<Scene rune={laguz} content={content} />);
  click("Next");
  click("Next");
  click("Next");

  const [sound, mixed, shape] = recallQuestions(laguz, content.runes, ["uruz", "ansuz", "laguz"]);
  if (!sound || !mixed || !shape) throw new Error("expected 3 questions");
  const wrong = sound.options.find((id) => id !== "laguz") ?? "";
  click(rune(wrong).transliteration);
  says(/Not that one/);
  click("Continue");
  click(/Rune choice 1/);
  click("Continue");
  click(new RegExp(`Rune choice ${shape.options.indexOf("laguz") + 1}:`));
  says(/^Right\./);
  click("Continue");

  says(/all the questions/);
});

test("the read beat asks for the missing runes first", () => {
  save("ansuz");
  render(<Scene rune={ansuz} content={content} />);
  for (let beat = 0; beat < 4; beat += 1) click("Next");

  says(/Carve these runes first/);
  expect(screen.getByRole("link", { name: "uruz" }).getAttribute("href")).toBe("/rune/uruz");
  click("Back");
});

test("alu can be read once its runes are carved", () => {
  save("uruz", "ansuz", "laguz");
  render(<Scene rune={ansuz} content={content} />);
  for (let beat = 0; beat < 4; beat += 1) click("Next");

  click("l");
  click("l");
  click("l");
  says(/Not quite/);
  click("Read it again");
  click("a");
  click("l");
  click("u");

  says(/You read it: alu/);
});

test("the stone shows what's carved", () => {
  save("uruz");
  render(<Stone runes={content.runes} />);

  says(/1 of 24 carved/);
  expect(screen.getByRole("link", { name: "uruz, carved" })).toBeDefined();
  expect(screen.getByRole("link", { name: "laguz, not carved yet" })).toBeDefined();
});

test("damaged progress has to be downloaded before starting fresh", () => {
  window.localStorage.setItem("kylver.progress", "broken");
  progressStore.reload();
  render(<ProgressNotice />);

  expect(screen.getByRole("button", { name: "Start fresh" })).toHaveProperty("disabled", true);
  fireEvent.click(screen.getByRole("link", { name: "Download the saved data" }));
  click("Start fresh");

  expect(screen.queryByRole("alert")).toBeNull();
});

test("blocked storage is announced", () => {
  const spy = vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
    throw new Error("blocked");
  });
  progressStore.reload();
  render(<ProgressNotice />);

  says(/won't save your progress/);
  spy.mockRestore();
});
