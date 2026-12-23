import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const nauthiz: Rune = {
  id: "nauthiz",
  order: 10,
  group: 2,
  glyph: "ᚾ",
  transliteration: "n",
  name: {
    text: "*nauthiz. The star marks a modern reconstruction. Scholars work it out from later names like the ones below.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "15, 26" }],
  },
  gloss: {
    text: "Need or hardship. The poems speak of trouble and of being left with little choice.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "15, 27, 31" }],
  },
  laterNames: {
    text: "Later sources call it nyd in Old English and nauðr in Old Norse. A late list of Gothic names may call it noicz, though Dickins marks that with a question.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "15, 26" }],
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
