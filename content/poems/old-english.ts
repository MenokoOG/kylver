import type { Poem } from "../../src/domain/content-schema.ts";

export const oldEnglishPoem: Poem = {
  id: "old-english",
  title: "The Old English rune poem",
  dating: {
    text: "This poem is much later than the oldest runes, which go back to the 300s at least. Dickins thinks it was composed before King Alfred's time, and that the copy it survives in was no earlier than the 1000s.",
    label: "historical",
    citations: [{ sourceId: "dickins-1915", pages: "1, 6" }],
  },
};
