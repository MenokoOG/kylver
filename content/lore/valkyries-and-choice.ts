import type { Lore } from "../../src/domain/content-schema.ts";

export const valkyriesAndChoice: Lore = {
  id: "valkyries-and-choice",
  title: "Valkyries and Choice: Selection, Honor, and Service",
  body: {
    text: "Valkyries are associated with selection in battle and the afterlife halls. In a modern study context, you can treat them as symbols of “choice under pressure” and “honor in constraint,” useful for reflection prompts and ethical decision-making exercises.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Helgakvida material; scattered Valkyrie references" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Valhalla context)" },
    ],
  },
  tags: ["poetic-edda", "warrior-code"],
  godIds: ["odinn"],
  runeIds: ["tiwaz", "algiz"],
};
