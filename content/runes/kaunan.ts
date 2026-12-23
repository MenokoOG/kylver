import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const kaunan: Rune = {
  id: "kaunan",
  order: 6,
  group: 1,
  glyph: "ᚲ",
  transliteration: "k",
  name: {
    text: "*kaunan. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "14, 24" }],
  },
  gloss: {
    text: "Not settled. The Norse poems call it an ulcer, a kind of sore. The Old English poem calls it a torch.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "14, 25, 29" }],
  },
  laterNames: {
    text: "Later sources call it cen in Old English and kaun in Old Norse. A late list of Gothic names may call it chozma, though Dickins marks that with a question.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "14, 24" }],
  },
  soundNote: 'k, like the "k" in "keep"',
  strokes: [
    [[65, 25], [35, 50], [65, 75]],
  ],
  variants: [],
};

export const kaunanStanza: Stanza = {
  runeId: "kaunan",
  poem: "old-english",
  originalText: [
    "Cen byþ cwicera gehwam, cuþ on fyre",
    "blac ond beorhtlic, byrneþ oftust",
    "ðær hi æþelingas inne restaþ.",
  ].join("\n"),
  translation: [
    "Every living person knows the torch by its flame.",
    "Pale and bright, it burns most often",
    "where nobles rest indoors.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
