import type { Lore } from "../../src/domain/content-schema.ts";

export const thorAndThurisaz: Lore = {
  id: "thor-and-thurisaz",
  title: "Thor, Boundaries, and Thurisaz",
  body: {
    text: "Thor stories are often used to model protection and strong boundaries. Thurisaz is frequently taught with the idea of 'threshold force' — power at the gate. In study: ask, 'what am I protecting, and what should I keep out?'",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "bellows-1923", section: "Thrymskvida; Hymiskvida" },
    ],
  },
  tags: ["gods", "protection", "boundaries"],
  godIds: ["thor"],
  runeIds: ["thurisaz"],
};
