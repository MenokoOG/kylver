import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const kenaz: Rune = {
  id: "kenaz",
  order: 6,
  group: 1,
  glyph: "ᚲ",
  transliteration: "k",
  name: {
    text: "Kenaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Torch, knowledge. Revelation; learning.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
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
