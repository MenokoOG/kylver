import { expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import { godsByGroup, godsOfRune, loreOfGod, loreOfRune } from "./links.ts";

const ids = (entries: readonly { id: string }[]) => entries.map(({ id }) => id);

test("a rune lists the gods and lore the data links to it", () => {
  expect(ids(godsOfRune(content, "tiwaz"))).toEqual(["tyr", "mani"]);
  expect(ids(loreOfRune(content, "tiwaz"))).toEqual(["tyr-oaths-and-tiwaz", "valkyries-and-choice"]);
  expect(godsOfRune(content, "isa")).toEqual([]);
});

test("a god lists the lore that names it", () => {
  expect(ids(loreOfGod(content, "tyr"))).toEqual(["tyr-oaths-and-tiwaz"]);
  expect(loreOfGod(content, "skadhi")).toEqual([]);
});

test("gods are grouped, and every god is in one group", () => {
  const groups = godsByGroup(content.gods);
  expect(groups[0]?.[0]).toBe("Aesir");
  expect(groups.flatMap(([, members]) => members)).toHaveLength(content.gods.length);
});
