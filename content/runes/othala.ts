import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const othala: Rune = {
  id: "othala",
  order: 24,
  group: 3,
  glyph: "ᛟ",
  transliteration: "o",
  name: {
    text: "Othala.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Heritage. Home; legacy.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "o, like the \"o\" in \"go\"",
  strokes: [
    [[22, 95], [75, 38], [50, 10], [25, 38], [78, 95]],
  ],
  variants: [],
};

export const othalaStanza: Stanza = {
  runeId: "othala",
  poem: "old-english",
  originalText: [
    "Eþel byþ oferleof æghwylcum men,",
    "gif he mot ðær rihtes and gerysena on",
    "brucan on bolde bleadum oftast.",
  ].join("\n"),
  translation: [
    "A home estate is very dear to everyone,",
    "if there in their own house they can often",
    "enjoy in plenty what is right and fitting.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "20-21" }],
};
