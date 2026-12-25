import type { Lore } from "../../src/domain/content-schema.ts";

export const freyrAndIngwaz: Lore = {
  id: "freyr-and-ingwaz",
  title: "Freyr, Prosperity, and Ingwaz",
  body: {
    text: "Freyr themes often include prosperity, peace, and the 'right season' for growth. Ingwaz is commonly taught as contained potential that ripens into release. Pair it with Fehu to remember: resources → stewardship → harvest.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  tags: ["gods", "fertility", "prosperity"],
  godIds: ["freyr"],
  runeIds: ["ingwaz", "fehu"],
};
