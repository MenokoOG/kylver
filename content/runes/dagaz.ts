import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const dagaz: Rune = {
  id: "dagaz",
  order: 23,
  group: 3,
  glyph: "ᛞ",
  transliteration: "d",
  name: {
    text: "Dagaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Day. Breakthrough; dawn.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "d, like the \"d\" in \"day\"",
  strokes: [
    [[20, 80], [20, 20], [80, 80], [80, 20], [20, 80]],
  ],
  variants: [],
};

export const dagazStanza: Stanza = {
  runeId: "dagaz",
  poem: "old-english",
  originalText: [
    "Dæg byþ drihtnes sond, deore mannum,",
    "mære metodes leoht, myrgþ and tohiht",
    "eadgum and earmum, eallum brice.",
  ].join("\n"),
  translation: [
    "Day is sent by the Lord and dear to people,",
    "the Maker's glorious light, joy and hope",
    "to rich and poor, and of use to all.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "20-21" }],
};
