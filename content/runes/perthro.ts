import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const perthro: Rune = {
  id: "perthro",
  order: 14,
  group: 2,
  glyph: "ᛈ",
  transliteration: "p",
  name: {
    text: "*perthro. The star marks a modern reconstruction. The reconstruction is very uncertain.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "16" }],
  },
  gloss: {
    text: "Unknown. Dickins says none of the suggested meanings can be relied on, and translates it as a chessman with a question mark.",
    label: "disputed",
    citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
  },
  laterNames: {
    text: "The Old English poem calls it peorð, and a late copy of a list of Gothic names has pertra. The Norse poems have no stanza for this rune.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "16, 24-27" }],
  },
  soundNote: "p, like the \"p\" in \"pin\"",
  strokes: [
    [[30, 95], [30, 5], [50, 22], [70, 8]],
    [[30, 95], [50, 78], [70, 92]],
  ],
  variants: [],
};

export const perthroStanza: Stanza = {
  runeId: "perthro",
  poem: "old-english",
  originalText: [
    "Peorð byþ symble plega and hlehter",
    "wlancum [on middum], ðar wigan sittaþ",
    "on beorsele bliþe ætsomne.",
  ].join("\n"),
  translation: [
    "Peorth always means play and laughter",
    "among the proud, where warriors sit",
    "happily together in the beer hall.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
};
