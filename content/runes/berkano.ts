import type { Rune, Stanza } from "../../src/domain/content-schema.ts";

export const berkano: Rune = {
  id: "berkano",
  order: 18,
  group: 3,
  glyph: "ᛒ",
  transliteration: "b",
  name: {
    text: "Berkano.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  gloss: {
    text: "Meaning: Birch, birth. Growth; renewal.",
    label: "modern",
    citations: [{ sourceId: "academy" }],
  },
  soundNote: "b, like the \"b\" in \"birch\"",
  strokes: [
    [[30, 95], [30, 5]],
    [[30, 5], [72, 27], [30, 50], [72, 73], [30, 95]],
  ],
  variants: [
    [
      [[30, 95], [30, 5]],
      [[30, 5], [72, 16], [30, 27], [72, 39], [30, 50], [72, 61], [30, 73], [72, 84], [30, 95]],
    ],
  ],
  variantNote: {
    text: "On the Hole rune-stone from Norway, dated between 50 BC and AD 275, this rune is cut with four pockets, and in other places on the stone with at least three. The writers who published the stone know of no other example from its time.",
    label: "historical",
    citations: [{ sourceId: "solheim-2025", pages: "431, 433" }],
  },
};

export const berkanoStanza: Stanza = {
  runeId: "berkano",
  poem: "old-english",
  originalText: [
    "Beorc byþ bleda leas, bereþ efne swa ðeah",
    "tanas butan tudder, biþ on telgum wlitig,",
    "heah on helme hrysted fægere,",
    "geloden leafum, lyfte getenge.",
  ].join("\n"),
  translation: [
    "This tree bears no fruit, yet even so",
    "it puts out shoots without seed. Its branches are lovely,",
    "its high crown finely dressed,",
    "heavy with leaves, reaching the sky.",
  ].join("\n"),
  translator: "Kylver",
  citations: [{ sourceId: "dickins-1915", pages: "18-19" }],
};
