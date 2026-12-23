import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const algiz: Rune = {
  id: "algiz",
  order: 15,
  group: 2,
  glyph: "ᛉ",
  transliteration: "z",
  name: {
    text: "*algiz. The star marks a modern reconstruction. The reconstruction is very uncertain.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
  },
  gloss: {
    text: "Unknown. The Old English stanza is about a kind of sedge or rush. Some have read an elk into the name, but Dickins says an earlier form of it can't be linked to the word for elk.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
  },
  laterNames: {
    text: "The Old English manuscript tradition writes it eolhx. A manuscript at Salzburg has ilcs.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
  },
  soundNote: "z, like the \"z\" in \"buzz\". No word began with this sound.",
  strokes: [
    [[50, 95], [50, 5]],
    [[22, 15], [50, 45], [78, 15]],
  ],
  variants: [],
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
