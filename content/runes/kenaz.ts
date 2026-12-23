import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const kenaz: Rune = {
  id: "kenaz",
  order: 6,
  group: 1,
  glyph: "ᚲ",
  transliteration: "k",
  name: {
    text: "*kenaz. The star marks a modern reconstruction from the Old English name, cen. Some books give *kaunan instead, after the Norse kaun.",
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

export const kenazStanza: Stanza = {
  runeId: "kenaz",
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
