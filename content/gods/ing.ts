import type { God } from "../../src/domain/content-schema.ts";

export const ing: God = {
  id: "ing",
  name: "Ing (Yngvi)",
  group: "Other",
  functions: ["production"],
  domains: ["fertility", "seed"],
  summary: {
    text: "Figure associated with seed-power and latent growth.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["ingwaz"],
};
