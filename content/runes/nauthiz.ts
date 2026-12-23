import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const nauthiz: Rune = {
  id: "nauthiz",
  order: 10,
  group: 2,
  glyph: "ᚾ",
  transliteration: "n",
  name: {
    text: "Nauthiz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Need. Constraint; endurance.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "n, like the \"n\" in \"need\"",
  strokes: [
    [[50, 95], [50, 5]],
    [[30, 35], [70, 60]],
  ],
  variants: [],
};

export const nauthizStanza: Stanza = {
  runeId: "nauthiz",
  poem: "old-english",
  originalText: [
    "Nyd byþ nearu on breostan; weorþeþ hi þeah oft niþa bearnum",
    "to helpe and to hæle gehwæþre, gif hi his hlystaþ æror.",
  ].join("\n"),
  translation: [
    "Need weighs hard on the heart, yet it often turns out",
    "to help and to save people,",
    "if they pay it heed in time.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "14-15" }],
};
