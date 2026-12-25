import type { Realm } from "../../src/domain/content-schema.ts";

export const midgard: Realm = {
  id: "midgard",
  order: 4,
  name: "Midgard",
  alsoSpelled: "Mithgarth",
  of: "people",
  claims: [
    {
      text: "Snorri says the gods used the giant Ymir's eyebrows to make a stronghold, and called it Midgard.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IV, section 8" }],
    },
    {
      text: "Bellows lists it as the world of men.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
