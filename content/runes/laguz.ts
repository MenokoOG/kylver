import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const laguz: Rune = {
  id: "laguz",
  order: 21,
  group: 3,
  glyph: "ᛚ",
  transliteration: "l",
  name: {
    text: "*laguz. The star means the name is a reconstruction. Rune names were first written down centuries later.",
    label: "historical",
    citations: [{ sourceId: "looijenga-2003", pages: "6-7" }],
  },
  gloss: {
    text: "Water: a lake or the sea.",
    label: "historical",
    citations: [
      { sourceId: "looijenga-2003", pages: "7, 154" },
      { sourceId: "dickins-1915", pages: "18-19" },
    ],
  },
  laterNames: {
    text: "Later sources call it lagu in Old English, laaz in a late copy of a list of Gothic names, and lögr in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "18-19, 32" }],
  },
  soundNote: 'l, like the "l" in "leaf"',
  strokes: [
    [[40, 95], [40, 5]],
    [[40, 5], [75, 30]],
  ],
  variants: [],
};

export const laguzStanza: Stanza = {
  runeId: "laguz",
  poem: "old-english",
  originalText: [
    "Lagu byþ leodum langsum geþuht,",
    "gif hi sculun neþan on nacan tealtum",
    "and hi sæyþa swyþe bregaþ",
    "and se brimhengest bridles ne gym[eð].",
  ].join("\n"),
  translation: [
    "Water seems endless to people",
    "if they have to set out on a rocking boat,",
    "and the sea waves terrify them,",
    "and the sea-horse ignores its bridle.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "18-19" }],
};
