import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const ansuz: Rune = {
  id: "ansuz",
  order: 4,
  group: 1,
  glyph: "ᚨ",
  transliteration: "a",
  name: {
    text: "Ansuz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: God, speech. Communication; inspiration.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: 'a, like the "a" in "father"',
  strokes: [
    [[35, 95], [35, 5]],
    [[35, 5], [75, 30]],
    [[35, 35], [75, 60]],
  ],
  variants: [],
};

export const ansuzStanza: Stanza = {
  runeId: "ansuz",
  poem: "old-english",
  originalText: [
    "Os byþ ordfruma ælcre spræce,",
    "wisdomes wraþu ond witena frofur",
    "and eorla gehwam eadnys ond tohiht.",
  ].join("\n"),
  translation: [
    "Os is the source of all speech,",
    "a support to wisdom and a comfort to the wise,",
    "and to every noble a blessing and a hope.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "12-13" }],
};
