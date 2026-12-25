import type { Lore } from "../../src/domain/content-schema.ts";

export const tyrOathsAndTiwaz: Lore = {
  id: "tyr-oaths-and-tiwaz",
  title: "Tyr, Oaths, and Tiwaz",
  body: {
    text: "Tyr is often framed around duty, law, and keeping one's word — even when it costs. When studying Tiwaz, practice a simple oath: pick one tiny habit (5 minutes a day) and keep it for 9 days.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Fenrir binding)" },
    ],
  },
  tags: ["gods", "ethics", "law"],
  godIds: ["tyr"],
  runeIds: ["tiwaz"],
};
