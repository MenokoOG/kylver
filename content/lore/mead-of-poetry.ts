import type { Lore } from "../../src/domain/content-schema.ts";

export const meadOfPoetry: Lore = {
  id: "mead-of-poetry",
  title: "Mead of Poetry: Inspiration as a Substance",
  body: {
    text: "In the Eddic tradition, “poetry” is not only skill — it is a mythic substance that can be gained, guarded, stolen, and distributed. For the app, you can tag inspiration entries (speech, song, learning, creative fire) and connect them to Ansuz/Kenaz study and Odin as a patron of insight.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Skaldskaparmal (Mead of Poetry story)" },
    ],
  },
  tags: ["prose-edda", "inspiration"],
  godIds: ["odinn"],
  runeIds: ["ansuz", "kenaz"],
};
