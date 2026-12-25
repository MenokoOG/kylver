import type { Source } from "../src/domain/content-schema.ts";

export const sources: Source[] = [
  {
    id: "academy",
    author: "Lawrence Jefferson II",
    title: "Elder Futhark Academy rune data",
    publisher: "Elder Futhark Academy, elderFuthark.js",
    year: 2026,
    rightsNote: "The owner's own data. Its names, meanings and notes are used as written.",
  },
  {
    id: "academy-lore",
    author: "Lawrence Jefferson II",
    title: "Elder Futhark Academy gods and lore data",
    publisher: "Elder Futhark Academy, gods.json, lore_lessons.json and rune_correspondences.json",
    year: 2026,
    rightsNote: "The owner's own data. Its summaries and study notes are used as written.",
  },
  {
    id: "bellows-1923",
    author: "Henry Adams Bellows (translator)",
    title: "The Poetic Edda: Translated from the Icelandic with an Introduction and Notes",
    publisher: "The American-Scandinavian Foundation, New York",
    year: 1923,
    rightsNote: "Named by the academy data as the source for its summaries. No text from it is quoted.",
  },
  {
    id: "anderson-1879",
    author: "Snorri Sturluson, translated by Rasmus B. Anderson",
    title: "The Younger Edda, Also Called Snorre's Edda, or the Prose Edda",
    publisher: "S. C. Griggs and Company, Chicago",
    year: 1879,
    rightsNote: "Named by the academy data as the source for its summaries. No text from it is quoted.",
  },
  {
    id: "looijenga-2003",
    author: "Tineke Looijenga",
    title: "Texts and Contexts of the Oldest Runic Inscriptions",
    publisher: "Brill, Leiden",
    year: 2003,
    rightsNote: "In copyright. Facts are cited and reworded; no text is copied.",
  },
  {
    id: "zimmermann-2021",
    author: "Christiane Zimmermann",
    title: "Corpus Editions of Inscriptions in the Older Futhark",
    publisher: "Futhark: International Journal of Runic Studies 12, pp. 49-79",
    year: 2021,
    url: "https://www.diva-portal.org/smash/get/diva2:1722791/FULLTEXT01.pdf",
    rightsNote: "The volume is published under CC BY. Facts are cited and reworded.",
  },
  {
    id: "dickins-1915",
    author: "Bruce Dickins",
    title: "Runic and Heroic Poems of the Old Teutonic Peoples",
    publisher: "Cambridge University Press",
    year: 1915,
    url: "https://archive.org/details/runicandheroicpo00dickuoft",
    rightsNote:
      "The medieval poems are out of copyright. Dickins's own translation is public domain in the U.S. but may not be elsewhere, so Kylver uses new translations.",
  },
];
