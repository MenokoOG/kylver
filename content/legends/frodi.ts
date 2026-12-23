import type { Legend } from "../../src/domain/content-schema.ts";

export const frodi: Legend = {
  id: "frodi",
  runeIds: ["jera"],
  figure: "Frodi the peace-king",
  retelling: [
    {
      text: "The Norwegian rune poem, which Dickins puts at the end of the 1200s, ends this rune's stanza with a king: it says Frodi was generous.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "7, 26-27" }],
    },
    {
      text: "Dickins describes Frodi as the peace-king of Danish legend. His days were said to be so safe that a gold ring lay out on a heath for many years.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "26" }],
    },
    {
      text: "That poem is far later than the Elder Futhark, so it doesn't show that early carvers linked this rune to Frodi.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "1, 7" }],
    },
  ],
};
