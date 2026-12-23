import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const fehu: Rune = {
  id: "fehu",
  order: 1,
  group: 1,
  glyph: "ᚠ",
  transliteration: "f",
  name: {
    text: "Fehu.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Cattle, wealth. Mobile wealth; prosperity.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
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
