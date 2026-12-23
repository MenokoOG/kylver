import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const eihwaz: Rune = {
  id: "eihwaz",
  order: 13,
  group: 2,
  glyph: "ᛇ",
  transliteration: "ï",
  name: {
    text: "*eihwaz. The star marks a modern reconstruction. Dickins suggests the name may have been *īhwiz.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "16" }],
  },
  gloss: {
    text: "Usually read as the yew tree, as in the Old English poem. Dickins says the sound it stood for in the oldest row is quite unknown.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
  },
  laterNames: {
    text: "The Old English poem calls it eoh, a yew. A manuscript at Salzburg has ih.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "16" }],
  },
  soundNote: "ï, a vowel made at the front of the mouth. Its exact sound is unsettled, and it is often written \"ei\".",
  strokes: [
    [[50, 95], [50, 5], [78, 20]],
    [[50, 95], [22, 80]],
  ],
  variants: [],
};

export const eihwazStanza: Stanza = {
  runeId: "eihwaz",
  poem: "old-english",
  originalText: [
    "Eoh byþ utan unsmeþe treow,",
    "heard hrusan fæst, hyrde fyres,",
    "wyrtrumun underwreþyd, wyn on eþle.",
  ].join("\n"),
  translation: [
    "The yew is a tree with rough bark outside,",
    "hard and firm in the ground, a keeper of fire,",
    "held up by its roots, a joy on one's land.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
};
