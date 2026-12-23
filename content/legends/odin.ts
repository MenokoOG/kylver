import type { Legend } from "../../src/domain/content-schema.ts";

export const odin: Legend = {
  id: "odin",
  runeIds: ["ansuz"],
  figure: "Odin",
  retelling: [
    {
      text: "The Icelandic rune poem, which Dickins dates to the 1400s, gives this rune's name to one god in particular. It calls him the old Gautr, prince of Asgard and lord of Valhalla. Gautr is one of Odin's names.",
      label: "historical",
      citations: [{ sourceId: "dickins-1915", pages: "7, 28-29" }],
    },
    {
      text: "That poem came centuries after the Elder Futhark. The older name just means a god, so it doesn't tell us whether early carvers thought of Odin.",
      label: "historical",
      citations: [
        { sourceId: "looijenga-2003", pages: "6-7" },
        { sourceId: "dickins-1915", pages: "12-13" },
      ],
    },
  ],
};
