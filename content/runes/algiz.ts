import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const algiz: Rune = {
  id: "algiz",
  order: 15,
  group: 2,
  glyph: "ᛉ",
  transliteration: "z",
  name: {
    text: "Algiz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Elk, protection. Shielding; help.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "z or r, like the \"z\" in \"buzz\". No word began with this sound.",
  strokes: [
    [[50, 95], [50, 5]],
    [[22, 15], [50, 45], [78, 15]],
  ],
  variants: [
    [
      [[50, 95], [50, 5]],
      [[22, 85], [50, 55], [78, 85]],
    ],
  ],
  variantNote: {
    text: "The Hole rune-stone from Norway, dated between 50 BC and AD 275, has this rune both ways up: with its branches pointing up, and turned over with them pointing down.",
    label: "historical",
    citations: [{ sourceId: "solheim-2025", pages: "431-433" }],
  },
};

export const algizStanza: Stanza = {
  runeId: "algiz",
  poem: "old-english",
  originalText: [
    "Eolh-secg eard hæfþ oftust on fenne",
    "wexeð on wature, wundaþ grimme,",
    "blode breneð beorna gehwylcne",
    "ðe him ænigne onfeng gedeþ.",
  ].join("\n"),
  translation: [
    "Elk-sedge lives mostly in the fen,",
    "grows in the water and wounds cruelly,",
    "marking with blood anyone",
    "who tries to take hold of it.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
};
