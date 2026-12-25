import type { Article } from "../../src/domain/content-schema.ts";

export const yggdrasil: Article = {
  id: "yggdrasil",
  title: "Yggdrasil, the tree",
  claims: [
    {
      text: "Voluspo names an ash called Yggdrasil that always grows green by Urth's well.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, stanza 19" }],
    },
    {
      text: "Grimnismol says three roots run three ways under the ash. Hel lives under the first, the frost-giants under the second, and the lands of men are under the last.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Grimnismol, stanza 31" }],
    },
    {
      text: "Snorri tells it differently. In his account one root is with the gods, one with the frost-giants, and the third reaches into Niflheim.",
      label: "disputed",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter VII, section 15" }, { sourceId: "bellows-1923", section: "Grimnismol, stanza 31" }],
    },
  ],
};
