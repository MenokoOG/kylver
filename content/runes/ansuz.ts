import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const ansuz: Rune = {
  id: "ansuz",
  order: 4,
  group: 1,
  glyph: "ᚨ",
  transliteration: "a",
  name: {
    text: "*ansuz. The star means the name is a reconstruction. Rune names were first written down centuries later.",
    label: "historical",
    citations: [{ sourceId: "looijenga-2003", pages: "6-7" }],
  },
  gloss: {
    text: "A god, one of the family of gods called the Aesir in Old Norse.",
    label: "historical",
    citations: [
      { sourceId: "looijenga-2003", pages: "7" },
      { sourceId: "dickins-1915", pages: "12-13" },
    ],
  },
  laterNames: {
    text: "Later sources call it os in Old English and óss in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "12-13, 28-29" }],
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
  note: {
    text: 'By the time of this poem the name had become "os", and its meaning here is debated. It may still mean a god. Dickins preferred the Latin word "os", which means mouth.',
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "12-13" }],
  },
};
