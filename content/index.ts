import type { Content } from "../src/domain/content-schema.ts";
import { elgesem } from "./inscriptions/elgesem.ts";
import { odin } from "./legends/odin.ts";
import { ansuz, ansuzStanza } from "./runes/ansuz.ts";
import { oldEnglishPoem } from "./poems/old-english.ts";
import { laguz, laguzStanza } from "./runes/laguz.ts";
import { uruz, uruzStanza } from "./runes/uruz.ts";
import { sources } from "./sources.ts";

export const content: Content = {
  sources,
  runes: [uruz, ansuz, laguz],
  poems: [oldEnglishPoem],
  stanzas: [uruzStanza, ansuzStanza, laguzStanza],
  legends: [odin],
  inscriptions: [elgesem],
  bindrunes: [],
};
