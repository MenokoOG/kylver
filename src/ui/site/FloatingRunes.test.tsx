// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { content } from "../../../content";
import { driftOf, FloatingRunes } from "./FloatingRunes";

afterEach(cleanup);

test("every rune floats, hidden from screen readers", () => {
  const { container } = render(<FloatingRunes runes={content.runes} />);
  const field = container.querySelector("[data-floating-runes]");
  expect(field?.getAttribute("aria-hidden")).toBe("true");
  expect(field?.querySelectorAll("svg")).toHaveLength(24);
  expect(field?.querySelectorAll("polyline").length).toBeGreaterThan(24);
});

test("each rune gets its own place on screen, and the layout never changes between renders", () => {
  const places = content.runes.map((_, index) => driftOf(index, content.runes.length));
  expect(new Set(places.map(({ left }) => left)).size).toBe(24);
  expect(places.every(({ left }) => left > 0 && left < 100)).toBe(true);
  expect(places.every(({ seconds }) => seconds >= 26 && seconds <= 50)).toBe(true);
  expect(places).toEqual(content.runes.map((_, index) => driftOf(index, content.runes.length)));
});
