import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const tiwaz: Rune = {
  id: "tiwaz",
  order: 17,
  group: 3,
  glyph: "ᛏ",
  transliteration: "t",
  name: {
    text: "Tiwaz.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Tyr, justice. Honor; right action.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "t, like the \"t\" in \"tree\"",
  strokes: [
    [[50, 95], [50, 5]],
    [[18, 30], [50, 5], [82, 30]],
  ],
  variants: [],
};

export const tiwazStanza: Stanza = {
  runeId: "tiwaz",
  poem: "old-english",
  originalText: [
    "Tir biþ tacna sum, healdeð trywa wel",
    "wiþ æþelingas; a biþ on færylde",
    "ofer nihta genipu, næfre swiceþ.",
  ].join("\n"),
  translation: [
    "Tir is one of the signs. It keeps faith well",
    "with princes, holds to its course",
    "above the dark of night, and never fails.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "18-19" }],
};
