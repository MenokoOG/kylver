import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const raidho: Rune = {
  id: "raidho",
  order: 5,
  group: 1,
  glyph: "ᚱ",
  transliteration: "r",
  name: {
    text: "*raidho. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "14, 24" }],
  },
  gloss: {
    text: "Usually read as riding, which is what both Norse poems mean. Dickins also reports another scholar's suggestion, a ship's tackle or harness.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "14, 25, 29" }],
  },
  laterNames: {
    text: "Later sources call it rad in Old English, reda in a late copy of a list of Gothic names, and reið in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "14, 24, 28" }],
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
  note: {
    text: "These lines are hard to translate. Dickins doubts the usual reading, in which riding only seems easy from indoors.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "14" }],
  },
};
