import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const jera: Rune = {
  id: "jera",
  order: 12,
  group: 2,
  glyph: "ᛃ",
  transliteration: "j",
  name: {
    text: "*jera. The star marks a modern reconstruction. Dickins writes it *jāra.",
    label: "modern",
    citations: [{ sourceId: "dickins-1915", pages: "26" }],
  },
  gloss: {
    text: "The year and what it brings. The Old English poem means summer, and the Norse poems a good harvest or plenty.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "16-17, 26-27, 31" }],
  },
  laterNames: {
    text: "Later sources call it ger in Old English, gaar in a late copy of a list of Gothic names, and ár in Old Norse.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "16, 26" }],
  },
  soundNote: "j, like the \"y\" in \"year\"",
  strokes: [
    [[50, 10], [20, 37], [50, 64]],
    [[50, 36], [80, 63], [50, 90]],
  ],
  variants: [],
};

export const jeraStanza: Stanza = {
  runeId: "jera",
  poem: "old-english",
  originalText: [
    "Ger byþ gumena hiht, ðonne God læteþ,",
    "halig heofones cyning, hrusan syllan",
    "beorhte bleda beornum ond ðearfum.",
  ].join("\n"),
  translation: [
    "Summer is people's hope, when God,",
    "holy king of heaven, lets the earth give",
    "bright fruits to rich and poor alike.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "16-17" }],
};
