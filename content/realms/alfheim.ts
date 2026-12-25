import type { Realm } from "../../src/domain/content-schema.ts";

export const alfheim: Realm = {
  id: "alfheim",
  order: 3,
  name: "Alfheim",
  of: "the elves",
  claims: [
    {
      text: "Snorri says the light-elves live in Alfheim, and that the dark-elves live down in the earth.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter VII, section 17" }],
    },
    {
      text: "The poem Grimnismol says the gods gave Alfheim to Freyr as a tooth-gift.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Grimnismol, stanza 5" }],
    },
  ],
};
