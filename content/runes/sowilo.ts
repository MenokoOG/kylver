import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const sowilo: Rune = {
  id: "sowilo",
  order: 16,
  group: 2,
  glyph: "ᛋ",
  transliteration: "s",
  name: {
    text: "*sowilo. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "17, 26" }],
  },
  gloss: {
    text: "The sun. All three rune poems take it that way.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "17, 27, 31" }],
  },
  laterNames: {
    text: "Later sources call it sigel in Old English, sugil in a late copy of a list of Gothic names, and sól in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "17, 26" }],
  },
  soundNote: "s, like the \"s\" in \"sun\"",
  strokes: [
    [[72, 5], [28, 35], [72, 65], [28, 95]],
  ],
  variants: [],
};

export const sowiloStanza: Stanza = {
  runeId: "sowilo",
  poem: "old-english",
  originalText: [
    "Sigel semannum symble biþ on hihte,",
    "ðonne hi hine feriaþ ofer fisces beþ,",
    "oþ hi brimhengest bringeþ to lande.",
  ].join("\n"),
  translation: [
    "The sun is always a hope to sailors",
    "as they travel over the fish's bath,",
    "until the sea-horse brings them to land.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
};
