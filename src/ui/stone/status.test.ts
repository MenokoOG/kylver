import { expect, test } from "vitest";

import { stoneStatus } from "./status";

test("a new learner sees the whole row waiting", () => {
  expect(stoneStatus(0, 24, 24)).toBe("0 of 24 carved. 24 left to carve.");
});

test("part of the way through, the line says how many are left", () => {
  expect(stoneStatus(11, 24, 24)).toBe("11 of 24 carved. 13 left to carve.");
  expect(stoneStatus(23, 24, 24)).toBe("23 of 24 carved. 1 left to carve.");
});

test("with every rune carved there is nothing left to count", () => {
  expect(stoneStatus(24, 24, 24)).toBe("24 of 24 carved.");
});

test("runes that aren't written yet are named apart from the ones left to carve", () => {
  expect(stoneStatus(2, 16, 24)).toBe("2 of 24 carved. 14 left to carve. 8 not written yet.");
  expect(stoneStatus(16, 16, 24)).toBe("16 of 24 carved. 8 not written yet.");
});
