import type { God } from "../../src/domain/content-schema.ts";

export const heimdallr: God = {
  id: "heimdallr",
  name: "Heimdallr",
  group: "Aesir",
  functions: ["sovereignty", "guardianship"],
  domains: ["watch", "boundaries", "order"],
  summary: {
    text: "Guardian figure associated with boundaries and watchfulness.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Rígsþula (Rig); Völuspá (Gjallarhorn at Ragnarök)" },
    ],
  },
  runeIds: ["mannaz"],
};
