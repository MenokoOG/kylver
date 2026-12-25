import type { Realm } from "../../src/domain/content-schema.ts";

export const muspelheim: Realm = {
  id: "muspelheim",
  order: 6,
  name: "Muspelheim",
  alsoSpelled: "Muspellsheim",
  of: "fire",
  claims: [
    {
      text: "Snorri says a world lay to the south called Muspelheim, light and hot, too bright for a stranger to bear. Surt stands on its border and guards it.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IV, section 4" }],
    },
    {
      text: "Bellows lists it as the world of fire.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
