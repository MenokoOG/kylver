import type { Article } from "../../src/domain/content-schema.ts";

export const nineWorlds: Article = {
  id: "nine-worlds",
  title: "The nine worlds",
  claims: [
    {
      text: "The Poetic Edda speaks of nine worlds. In Voluspo the seeress says she knew nine worlds, the nine in the tree. In Vafthruthnismol a giant says he came to nine worlds.",
      label: "historical",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, stanza 2" }, { sourceId: "bellows-1923", section: "Vafthruthnismol, stanza 43" }],
    },
    {
      text: "Snorri's Edda also counts nine. It says Odin gave Hel power over nine worlds.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IX, section 34" }],
    },
    {
      text: "Kylver found no list of the nine by name in either text. The list shown here is the one Bellows gave in a note in 1923, and he called the ninth world uncertain.",
      label: "disputed",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }],
    },
  ],
};
