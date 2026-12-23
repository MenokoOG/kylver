import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const isa: Rune = {
  id: "isa",
  order: 11,
  group: 2,
  glyph: "ᛁ",
  transliteration: "i",
  name: {
    text: "*isa. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "14, 26" }],
  },
  gloss: {
    text: "Ice. All three rune poems take it that way.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "15, 27, 31" }],
  },
  laterNames: {
    text: "Later sources call it is in Old English and ís in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "14, 26" }],
  },
  soundNote: "i, like the \"i\" in \"machine\"",
  strokes: [
    [[50, 95], [50, 5]],
  ],
  variants: [],
};

export const isaStanza: Stanza = {
  runeId: "isa",
  poem: "old-english",
  originalText: [
    "Is byþ oferceald, ungemetum slidor,",
    "glisnaþ glæshluttur gimmum gelicust,",
    "flor forste geworuht, fæger ansyne.",
  ].join("\n"),
  translation: [
    "Ice is bitterly cold and slippery beyond measure.",
    "It glitters, clear as glass, much like jewels,",
    "a floor made by frost, lovely to see.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
