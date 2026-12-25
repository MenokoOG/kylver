import type { God } from "../../src/domain/content-schema.ts";

export const frigg: God = {
  id: "frigg",
  name: "Frigg",
  group: "Aesir",
  functions: ["sovereignty"],
  domains: ["home", "foresight", "queenship"],
  summary: {
    text: "Associated with queenship and household order.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "anderson-1879", section: "Gylfaginning (Frigg; Baldr’s protections)" },
    ],
  },
  runeIds: ["berkano"],
};
