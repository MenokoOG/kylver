import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const uruz: Rune = {
  id: "uruz",
  order: 2,
  group: 1,
  glyph: "ᚢ",
  transliteration: "u",
  name: {
    text: "*uruz. The star means the name is a reconstruction. Rune names were first written down centuries later.",
    label: "historical",
    citations: [{ sourceId: "looijenga-2003", pages: "6-7" }],
  },
  gloss: {
    text: "Usually read as the aurochs, a large wild ox, as in the Old English poem. The later Icelandic poem gives the name another meaning: a rain shower.",
    label: "disputed",
    citations: [
      { sourceId: "looijenga-2003", pages: "7" },
      { sourceId: "dickins-1915", pages: "12-13, 28-29" },
    ],
  },
  laterNames: {
    text: "Later sources call it ur in Old English, uraz in a late copy of a list of Gothic names, and úr in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "12-13, 28" }],
  },
  soundNote: 'u, like the "oo" in "boot"',
  strokes: [
    [[25, 95], [25, 5]],
    [[25, 5], [75, 35], [75, 95]],
  ],
  variants: [],
};

export const uruzStanza: Stanza = {
  runeId: "uruz",
  poem: "old-english",
  originalText: [
    "Ur byþ anmod ond oferhyrned,",
    "felafrecne deor, feohteþ mid hornum,",
    "mære morstapa; þæt is modig wuht.",
  ].join("\n"),
  translation: [
    "The aurochs is fierce, with great horns above,",
    "a savage beast that fights with its horns,",
    "a famous walker of the moors. That is a creature with spirit.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "12-13" }],
};
