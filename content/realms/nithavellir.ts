import type { Realm } from "../../src/domain/content-schema.ts";

export const nithavellir: Realm = {
  id: "nithavellir",
  order: 9,
  name: "Nithavellir",
  of: "the dwarfs, perhaps",
  claims: [
    {
      text: "The poem Voluspo says a hall of gold rose northward in Nithavellir for Sindri's race.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, stanza 37" }],
    },
    {
      text: "Bellows guesses the ninth world is that of the dwarfs, perhaps Nithavellir, and says the ninth world is uncertain.",
      label: "disputed",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
