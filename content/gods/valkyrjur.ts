import type { God } from "../../src/domain/content-schema.ts";

export const valkyrjur: God = {
  id: "valkyrjur",
  name: "Valkyrjur",
  group: "Other",
  functions: ["strength"],
  domains: ["choice", "battle"],
  summary: {
    text: "Choosers of the slain; associated with battle selection and honor.",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
    ],
  },
  runeIds: ["algiz"],
};
