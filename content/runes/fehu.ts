import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const fehu: Rune = {
  id: "fehu",
  order: 1,
  group: 1,
  glyph: "ᚠ",
  transliteration: "f",
  name: {
    text: "*fehu. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "12, 24" }],
  },
  gloss: {
    text: "Wealth. All three rune poems take it that way.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "13, 25, 29" }],
  },
  laterNames: {
    text: "Later sources call it feoh in Old English, fe in a late copy of a list of Gothic names, and fé in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "12, 24" }],
  },
  soundNote: 'f, like the "f" in "fire"',
  strokes: [
    [[30, 95], [30, 5]],
    [[30, 35], [70, 5]],
    [[30, 60], [70, 30]],
  ],
  variants: [],
};

export const fehuStanza: Stanza = {
  runeId: "fehu",
  poem: "old-english",
  originalText: [
    "Feoh byþ frofur fira gehwylcum;",
    "sceal ðeah manna gehwylc miclun hyt dælan",
    "gif he wile for drihtne domes hleotan.",
  ].join("\n"),
  translation: [
    "Wealth is a comfort to everyone,",
    "yet each person must share it freely",
    "if they want to win honour before the Lord.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "12-13" }],
};
