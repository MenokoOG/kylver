import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const gebo: Rune = {
  id: "gebo",
  order: 7,
  group: 1,
  glyph: "ᚷ",
  transliteration: "g",
  name: {
    text: "*gebo. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "15" }],
  },
  gloss: {
    text: "Generosity, the giving of gifts. The Norse poems have no stanza for this rune.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "7, 15" }],
  },
  laterNames: {
    text: "Later sources call it gyfu in Old English, and a late list of Gothic names calls it geuua.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "15" }],
  },
  soundNote: 'g, like the "g" in "give"',
  strokes: [
    [[20, 10], [80, 90]],
    [[80, 10], [20, 90]],
  ],
  variants: [],
};

export const geboStanza: Stanza = {
  runeId: "gebo",
  poem: "old-english",
  originalText: [
    "Gyfu gumena byþ gleng and herenys,",
    "wraþu and wyrþscype and wræcna gehwam",
    "ar and ætwist, ðe byþ oþra leas.",
  ].join("\n"),
  translation: [
    "Giving brings people honour and praise,",
    "support and dignity, and to any outcast",
    "who has nothing else, it is help and a living.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
