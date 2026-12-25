// @vitest-environment jsdom
import { cleanup, render } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { EFFECTS, WrittenText, writingMs } from "./WrittenText";

afterEach(cleanup);

test("screen readers get the plain text once, and the moving letters are hidden from them", () => {
  const { container } = render(<WrittenText text="Learn to read" />);
  const [plain, written] = container.children;
  expect(plain?.textContent).toBe("Learn to read");
  expect(plain?.className).toBe("hidden");
  expect(written?.getAttribute("aria-hidden")).toBe("true");
  expect(written?.getAttribute("data-effect")).toBe("smoke");
  expect(written?.textContent).toBe("Learntoread");
});

test("letters arrive one after another, and words stay whole", () => {
  const { container } = render(<WrittenText text="ab cd" stepMs={50} startMs={100} />);
  const written = container.children[1];
  expect(written?.children).toHaveLength(2);
  const delays = [...(written?.querySelectorAll("span > span > span") ?? [])].map((letter) => (letter as HTMLElement).style.animationDelay);
  expect(delays).toEqual(["100ms", "150ms", "200ms", "250ms"]);
  expect(writingMs("ab cd", 50)).toBe(200);
});

test("every effect marks the text with its own name", () => {
  for (const effect of EFFECTS) {
    const { container } = render(<WrittenText text="rune" effect={effect} />);
    expect(container.children[1]?.getAttribute("data-effect")).toBe(effect);
    cleanup();
  }
});
