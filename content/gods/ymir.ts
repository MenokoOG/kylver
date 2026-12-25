import type { God } from "../../src/domain/content-schema.ts";

export const ymir: God = {
  id: "ymir",
  name: "Ymir",
  group: "Other",
  functions: ["chaos"],
  domains: ["primordial"],
  summary: {
    text: "Primordial being representing primal, untamed forces.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["hagalaz"],
};
