import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const wunjo: Rune = {
  id: "wunjo",
  order: 8,
  group: 1,
  glyph: "ᚹ",
  transliteration: "w",
  name: {
    text: "*wunjo. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
  },
  gloss: {
    text: "Joy or bliss, as Dickins reads the Old English stanza. The Norse poems have no stanza for this rune.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "7, 15" }],
  },
  laterNames: {
    text: "The Old English tradition calls it wyn. The stanza itself opens with the form wenne.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
  },
  soundNote: 'w, like the "w" in "wind"',
  strokes: [
    [[35, 95], [35, 5]],
    [[35, 5], [72, 27], [35, 50]],
  ],
  variants: [],
};

export const wunjoStanza: Stanza = {
  runeId: "wunjo",
  poem: "old-english",
  originalText: [
    "Wenne bruceþ, ðe can weana lyt",
    "sares and sorge and him sylfa hæfþ",
    "blæd and blysse and eac byrga geniht.",
  ].join("\n"),
  translation: [
    "Joy belongs to one who knows little of trouble,",
    "pain and sorrow, and who has for himself",
    "plenty, happiness and a good enough home.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
