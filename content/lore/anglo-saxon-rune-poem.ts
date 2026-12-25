import type { Lore } from "../../src/domain/content-schema.ts";

export const angloSaxonRunePoem: Lore = {
  id: "anglo-saxon-rune-poem",
  title: "Anglo-Saxon Rune Poem: Kennings and Images",
  body: {
    text: "The Anglo-Saxon poem is useful even if you focus on Elder Futhark: it preserves a pattern of “name + teaching image.” When you see a rune, ask: what is the concrete thing (cattle, aurochs, thorn), what is the social meaning (wealth, strength, protection), and what is the behavioral advice (share, endure, respect)?",
    label: "modern",
    citations: [
      { sourceId: "academy-lore" },
      { sourceId: "dickins-1915", section: "Anglo-Saxon Rune Poem" },
    ],
  },
  tags: ["rune-poems", "anglo-saxon"],
  godIds: [],
  runeIds: ["fehu", "uruz", "thurisaz", "ansuz", "raidho", "kenaz", "gebo", "wunjo"],
};
