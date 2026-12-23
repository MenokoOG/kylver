import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const ingwaz: Rune = {
  id: "ingwaz",
  order: 22,
  group: 3,
  glyph: "ᛜ",
  transliteration: "ng",
  name: {
    text: "Ingwaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Ing, seed. Potential; gestation.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "ng, like the \"ng\" in \"sing\"",
  strokes: [
    [[50, 20], [78, 50], [50, 80], [22, 50], [50, 20]],
  ],
  variants: [],
};

export const ingwazStanza: Stanza = {
  runeId: "ingwaz",
  poem: "old-english",
  originalText: [
    "Ing wæs ærest mid East-Denum",
    "gesewen secgun, oþ he siððan est",
    "ofer wæg gewat; wæn æfter ran;",
    "ðus Heardingas ðone hæle nemdun.",
  ].join("\n"),
  translation: [
    "Ing was first seen by people among the East Danes,",
    "until in time he went east",
    "over the waves, and his wagon ran after him.",
    "So the Heardings named the hero.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "20-21" }],
};
