import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const isa: Rune = {
  id: "isa",
  order: 11,
  group: 2,
  glyph: "ᛁ",
  transliteration: "i",
  name: {
    text: "Isa.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Ice. Stillness; focus.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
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
