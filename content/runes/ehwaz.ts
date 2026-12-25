import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const ehwaz: Rune = {
  id: "ehwaz",
  order: 19,
  group: 3,
  glyph: "ᛖ",
  transliteration: "e",
  name: {
    text: "Ehwaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Horse. Movement; trust.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "e, like the \"e\" in \"bet\"",
  strokes: [
    [[25, 95], [25, 5]],
    [[75, 95], [75, 5]],
    [[25, 5], [50, 30], [75, 5]],
  ],
  variants: [
    [
      [[25, 95], [25, 5]],
      [[75, 95], [75, 5]],
      [[25, 5], [75, 5]],
    ],
  ],
  variantNote: {
    text: "This rune has two forms. One joins the two staves with a straight bar. The other joins them with two slanting branches, and its earliest known example is on the Hole rune-stone from Norway.",
    label: "historical",
    citations: [
      { sourceId: "zimmermann-2021", pages: "53" },
      { sourceId: "solheim-2025", pages: "432" },
    ],
  },
};

export const ehwazStanza: Stanza = {
  runeId: "ehwaz",
  poem: "old-english",
  originalText: [
    "Eh byþ for eorlum æþelinga wyn,",
    "hors hofum wlanc, ðær him hæleþ ymb[e]",
    "welege on wicgum wrixlaþ spræce",
    "and biþ unstyllum æfre frofur.",
  ].join("\n"),
  translation: [
    "The horse is a prince's joy before the nobles,",
    "a steed proud of its hooves, when heroes,",
    "rich riders, trade talk about it,",
    "and it is always a comfort to the restless.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "18-19" }],
};
