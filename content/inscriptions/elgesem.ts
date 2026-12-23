import type { Inscription } from "../../src/domain/content-schema.ts";

export const elgesem: Inscription = {
  id: "elgesem",
  object: "Rune stone, found face down in a grave mound in 1870",
  findPlace: "Elgesem, Sandefjord, Vestfold, Norway",
  dating: {
    text: "Looijenga lists it with the inscriptions from about 150 to 700 AD and gives no closer date.",
    label: "historical",
    citations: [{ sourceId: "looijenga-2003", pages: "1, 343-344" }],
  },
  direction: "right-to-left",
  runeIds: ["ansuz", "laguz", "uruz"],
  transliteration: "alu",
  reading: {
    text: "alu. It's the only word on the stone. The runes run from the top down and read from right to left.",
    label: "historical",
    citations: [{ sourceId: "looijenga-2003", pages: "194, 344" }],
  },
  meaning: {
    text: 'The word itself means "ale". Why people carved it on stones, urns and gold pendants isn\'t known. Suggestions include magic, a ritual drink and a link to the dead.',
    label: "disputed",
    citations: [{ sourceId: "looijenga-2003", pages: "191, 194-195" }],
  },
  use: "lesson",
};
