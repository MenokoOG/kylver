import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const thurisaz: Rune = {
  id: "thurisaz",
  order: 3,
  group: 1,
  glyph: "ᚦ",
  transliteration: "þ",
  name: {
    text: "Thurisaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Giant, thorn. Defense; disruptive force.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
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
