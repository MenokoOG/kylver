import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const thurisaz: Rune = {
  id: "thurisaz",
  order: 3,
  group: 1,
  glyph: "ᚦ",
  transliteration: "þ",
  name: {
    text: "*thurisaz. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "12-13, 24" }],
  },
  gloss: {
    text: "Not settled. The Old English poem calls it a thorn and the Norse poems call it a giant. A late list of Gothic names has a third word, thyth.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "13, 25, 29" }],
  },
  laterNames: {
    text: "Later sources call it ðorn in Old English, thyth in a late copy of a list of Gothic names, and þurs in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "12-13, 24" }],
  },
  soundNote: 'th, like the "th" in "thorn"',
  strokes: [
    [[35, 95], [35, 5]],
    [[35, 25], [75, 48], [35, 70]],
  ],
  variants: [],
};

export const thurisazStanza: Stanza = {
  runeId: "thurisaz",
  poem: "old-english",
  originalText: [
    "Ðorn byþ ðearle scearp; ðegna gehwylcum",
    "anfeng ys yfyl, ungemetum reþe",
    "manna gehwylcum, ðe him mid resteð.",
  ].join("\n"),
  translation: [
    "A thorn is very sharp,",
    "a bad thing for any warrior to grasp,",
    "and very harsh on anyone who rests among them.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "12-13" }],
};
