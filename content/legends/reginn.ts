import type { Legend } from "../../src/domain/content-schema.ts";

export const reginn: Legend = {
  id: "reginn",
  runeIds: ["raidho"],
  figure: "Reginn the smith",
  retelling: [
    {
      text: "The Norwegian rune poem, which Dickins puts at the end of the 1200s, closes this rune's stanza with a smith: Reginn forged the finest sword.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "7, 25" }],
    },
    {
      text: "In the legend, as Dickins tells it, Reginn raised the hero Sigurd, forged him the sword Gramr and talked him into killing the dragon Fafnir, Reginn's own brother.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "25" }],
    },
    {
      text: "That poem is far later than the Elder Futhark, so it doesn't show that early carvers linked this rune to Reginn.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "1, 7" }],
    },
  ],
};
