import type { Realm } from "../../src/domain/content-schema.ts";

export const jotunheim: Realm = {
  id: "jotunheim",
  order: 5,
  name: "Jotunheim",
  of: "the giants",
  claims: [
    {
      text: "Snorri places giants there: Norfi lived in Jotunheim, and so did the giantess Angerboda.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter V, section 10" }, { sourceId: "anderson-1879", section: "Gylfaginning, chapter IX, section 34" }],
    },
    {
      text: "Bellows lists it as the world of the giants.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
