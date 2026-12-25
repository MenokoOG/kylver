import type { Realm } from "../../src/domain/content-schema.ts";

export const vanaheim: Realm = {
  id: "vanaheim",
  order: 2,
  name: "Vanaheim",
  of: "the Vanir",
  claims: [
    {
      text: "Snorri says Njord was fostered in Vanaheim, and that the Vanir gave him to the gods as a hostage.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter VIII, section 23" }],
    },
    {
      text: "Bellows lists it as the world of the Wanes.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
