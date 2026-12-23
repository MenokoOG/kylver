import type { Source } from "../src/domain/content-schema.ts";

export const sources: Source[] = [
  {
    id: "looijenga-2003",
    author: "Tineke Looijenga",
    title: "Texts and Contexts of the Oldest Runic Inscriptions",
    publisher: "Brill, Leiden",
    year: 2003,
    rightsNote: "In copyright. Facts are cited and reworded; no text is copied.",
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
