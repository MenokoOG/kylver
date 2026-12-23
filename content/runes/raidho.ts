import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const raidho: Rune = {
  id: "raidho",
  order: 5,
  group: 1,
  glyph: "ᚱ",
  transliteration: "r",
  name: {
    text: "Raidho.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Ride, journey. Travel; right order.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: 'r, like the "r" in "road"',
  strokes: [
    [[30, 95], [30, 5]],
    [[30, 5], [70, 27], [30, 50], [75, 95]],
  ],
  variants: [],
};

export const raidhoStanza: Stanza = {
  runeId: "raidho",
  poem: "old-english",
  originalText: [
    "Rad byþ on recyde rinca gehwylcum",
    "sefte ond swiþhwæt, ðamðe sitteþ on ufan",
    "meare mægenheardum ofer milpaþas.",
  ].join("\n"),
  translation: [
    "Riding is easy for any warrior indoors,",
    "and takes real daring for one who sits high",
    "on a powerful horse along the long roads.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
