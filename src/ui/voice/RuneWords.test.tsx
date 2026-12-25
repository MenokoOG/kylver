// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { EFFECTS } from "@/ui/site/WrittenText";

import { RuneVoice } from "./RuneVoice";
import { anotherEffect, RuneWords } from "./RuneWords";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

const LINES = ["I am Fehu. My sound is f.", "Wealth is a comfort to everyone,"];
const effectShown = () => screen.getByRole("region", { name: "Fehu, in its own words" }).querySelector("[data-effect]")?.getAttribute("data-effect");

test("the rune's words are written out, readable as plain text, with a note that the voice is quiet", () => {
  render(<RuneWords name="Fehu" lines={LINES} />);
  expect(screen.getByRole("status").textContent).toBe("Fehu's voice is quiet for now. Here are its words from the lesson.");
  for (const line of LINES) expect(screen.getByText(line).className).toBe("hidden");
  expect(EFFECTS).toContain(effectShown());
});

test("with the voice on, the same words are written out above the talk", async () => {
  vi.stubGlobal("fetch", () => Promise.resolve(Response.json({ available: true })));
  render(<RuneVoice runeId="fehu" name="Fehu" intro={<RuneWords name="Fehu" lines={LINES} awake />} />);
  await screen.findByText("Here are Fehu's words from the lesson. Ask it more below.");
  for (const line of LINES) expect(screen.getByText(line).className).toBe("hidden");
  expect(EFFECTS).toContain(effectShown());
  expect(screen.getByLabelText("Ask Fehu")).toBeTruthy();
  expect(screen.queryByText(/quiet for now/)).toBeNull();
});

test("writing it again always picks a different effect", () => {
  vi.spyOn(Math, "random").mockReturnValue(0);
  render(<RuneWords name="Fehu" lines={LINES} />);
  expect(effectShown()).toBe("smoke");
  fireEvent.click(screen.getByRole("button", { name: "Write it again" }));
  expect(effectShown()).toBe("carve");
  fireEvent.click(screen.getByRole("button", { name: "Write it again" }));
  expect(effectShown()).toBe("smoke");
});

test("the pick covers every effect and never repeats the current one", () => {
  expect(EFFECTS.map((_, at) => anotherEffect(undefined, at / EFFECTS.length))).toEqual([...EFFECTS]);
  expect(anotherEffect(undefined, 0.999999)).toBe("tide");
  for (const current of EFFECTS) {
    for (const roll of [0, 0.4, 0.8, 0.999999]) expect(anotherEffect(current, roll)).not.toBe(current);
  }
});

test("a resting voice shows the rune's words when the page supplies them", async () => {
  vi.stubGlobal("fetch", () => Promise.resolve(Response.json({ available: false })));
  render(<RuneVoice runeId="fehu" name="Fehu" resting={<RuneWords name="Fehu" lines={LINES} />} />);
  await screen.findByText("Fehu's voice is quiet for now. Here are its words from the lesson.");
  expect(screen.queryByText("Fehu is resting right now. The lessons still work.")).toBeNull();
});
