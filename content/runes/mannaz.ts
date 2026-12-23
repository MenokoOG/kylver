import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const mannaz: Rune = {
  id: "mannaz",
  order: 20,
  group: 3,
  glyph: "ᛗ",
  transliteration: "m",
  name: {
    text: "Mannaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Human. Self; community.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "m, like the \"m\" in \"man\"",
  strokes: [
    [[25, 95], [25, 5]],
    [[75, 95], [75, 5]],
    [[25, 5], [75, 60]],
    [[75, 5], [25, 60]],
  ],
  variants: [],
};

export const mannazStanza: Stanza = {
  runeId: "mannaz",
  poem: "old-english",
  originalText: [
    "Man byþ on myrgþe his magan leof:",
    "sceal þeah anra gehwylc oðrum swican,",
    "forðam drihten wyle dome sine",
    "þæt earme flæsc eorþan betæcan.",
  ].join("\n"),
  translation: [
    "A cheerful person is dear to their kin,",
    "yet each one must some day fail the others,",
    "because the Lord, by his judgement,",
    "will give the poor flesh to the earth.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "18-19" }],
};
