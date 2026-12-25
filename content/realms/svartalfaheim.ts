import type { Realm } from "../../src/domain/content-schema.ts";

export const svartalfaheim: Realm = {
  id: "svartalfaheim",
  order: 7,
  name: "Svartalfaheim",
  of: "the dark elves",
  claims: [
    {
      text: "Snorri names it once, as the home of the dwarfs who made the fetter Gleipnir.",
      label: "historical",
      citations: [{ sourceId: "anderson-1879", section: "Gylfaginning, chapter IX, section 35" }],
    },
    {
      text: "Bellows lists it as the world of the dark elves. Snorri's own line puts dwarfs there, so the two don't quite agree.",
      label: "disputed",
      citations: [{ sourceId: "bellows-1923", section: "Voluspo, note to stanza 2" }, { sourceId: "anderson-1879", section: "Gylfaginning, chapter IX, section 35" }],
    },
  ],
};
