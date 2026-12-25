import type { Realm } from "../../src/domain/content-schema.ts";

export const niflheim: Realm = {
  id: "niflheim",
  order: 8,
  name: "Niflheim",
  of: "the dead",
  claims: [
    {
      text: "Snorri says Niflheim existed many ages before the earth was made, with the well Hvergelmir in its midst.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IV, section 4" }],
    },
    {
      text: "He also says Odin cast Hel into Niflheim and gave her power over nine worlds.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IX, section 34" }],
    },
    {
      text: "Bellows lists it as the world of the dead.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
