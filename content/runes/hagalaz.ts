import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const hagalaz: Rune = {
  id: "hagalaz",
  order: 9,
  group: 2,
  glyph: "ᚺ",
  transliteration: "h",
  name: {
    text: "*hagalaz. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "14-15, 25" }],
  },
  gloss: {
    text: "Hail. All three rune poems take it that way.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "15, 25, 31" }],
  },
  laterNames: {
    text: "Later sources call it hægl in Old English, haal in a late copy of a list of Gothic names, and hagall in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "14-15, 25" }],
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
