import type { Realm } from "../../src/domain/content-schema.ts";

export const asgard: Realm = {
  id: "asgard",
  order: 1,
  name: "Asgard",
  alsoSpelled: "Asgarth",
  of: "the gods",
  claims: [
    {
      text: "Snorri says the sons of Bor built a stronghold in the middle of the world and called it Asgard.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter V, section 9" }],
    },
    {
      text: "Bellows counts it first among the nine worlds, as the world of the gods.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
