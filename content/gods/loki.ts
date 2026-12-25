import type { God } from "../../src/domain/content-schema.ts";

export const loki: God = {
  id: "loki",
  name: "Loki",
  group: "Aesir/Jotnar",
  functions: ["change", "challenge"],
  domains: ["trickery", "transformation", "chaos"],
  summary: {
    text: "A boundary-breaker figure; catalyst for change, disruption, and hard lessons.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Lokasenna" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Loki, Baldr, Ragnarök arc)" },
    ],
  },
  runeIds: [],
};
