import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const hagalaz: Rune = {
  id: "hagalaz",
  order: 9,
  group: 2,
  glyph: "ᚺ",
  transliteration: "h",
  name: {
    text: "Hagalaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Hail. Disruption; reset.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "h, like the \"h\" in \"hall\"",
  strokes: [
    [[30, 95], [30, 5]],
    [[70, 95], [70, 5]],
    [[30, 35], [70, 65]],
  ],
  variants: [
    [
      [[30, 95], [30, 5]],
      [[70, 95], [70, 5]],
      [[30, 25], [70, 50]],
      [[30, 50], [70, 75]],
    ],
  ],
  variantNote: {
    text: "This rune has two forms. The two-barred one is typical of early inscriptions from west-central Europe. The one-barred one points to Scandinavian work.",
    label: "historical",
    citations: [{ sourceId: "zimmermann-2021", pages: "71" }],
  },
};

export const hagalazStanza: Stanza = {
  runeId: "hagalaz",
  poem: "old-english",
  originalText: [
    "Hægl byþ hwitust corna; hwyrft hit of heofones lyfte,",
    "wealcaþ hit windes scura; weorþeþ hit to wætere syððan.",
  ].join("\n"),
  translation: [
    "Hail is the whitest of grains. It whirls down from the sky,",
    "gusts of wind toss it about, and then it turns to water.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
