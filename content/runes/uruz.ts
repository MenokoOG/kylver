import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const uruz: Rune = {
  id: "uruz",
  order: 2,
  group: 1,
  glyph: "ᚢ",
  transliteration: "u",
  name: {
    text: "Uruz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Aurochs, strength. Raw power; vitality.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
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
