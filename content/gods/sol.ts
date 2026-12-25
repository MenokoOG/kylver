import type { God } from "../../src/domain/content-schema.ts";

export const sol: God = {
  id: "sol",
  name: "Sol (Sunna)",
  group: "Other",
  functions: ["phenomena"],
  domains: ["sun", "illumination"],
  summary: {
    text: "Personification of the sun; illumination and clarity.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["sowilo"],
};
