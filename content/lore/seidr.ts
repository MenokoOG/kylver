import type { Lore } from "../../src/domain/content-schema.ts";

export const seidr: Lore = {
  id: "seidr",
  title: "Seiðr",
  body: {
    text: "Seiðr is often described as a form of Norse magical practice. In this curriculum we treat it as historical/cultural context plus a memory aid for correspondences, not as a promise of outcomes.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Freyja + seidr context)" },
    ],
  },
  tags: ["practice", "seidr"],
  godIds: ["freyja", "odinn"],
  runeIds: [],
};
