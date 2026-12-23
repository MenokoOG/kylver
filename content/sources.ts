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
