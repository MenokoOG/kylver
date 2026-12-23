import type { Content } from "../src/domain/content-schema.ts";
import { elgesem } from "./inscriptions/elgesem.ts";
import { odin } from "./legends/odin.ts";
import { reginn } from "./legends/reginn.ts";
import { oldEnglishPoem } from "./poems/old-english.ts";
import { ansuz, ansuzStanza } from "./runes/ansuz.ts";
import { fehu, fehuStanza } from "./runes/fehu.ts";
import { gebo, geboStanza } from "./runes/gebo.ts";
import { kaunan, kaunanStanza } from "./runes/kaunan.ts";
import { laguz, laguzStanza } from "./runes/laguz.ts";
import { raido, raidoStanza } from "./runes/raido.ts";
import { thurisaz, thurisazStanza } from "./runes/thurisaz.ts";
import { uruz, uruzStanza } from "./runes/uruz.ts";
import { wunjo, wunjoStanza } from "./runes/wunjo.ts";
import { sources } from "./sources.ts";

export const content: Content = {
  sources,
  runes: [fehu, uruz, thurisaz, ansuz, raido, kaunan, gebo, wunjo, laguz],
  poems: [oldEnglishPoem],
  stanzas: [fehuStanza, uruzStanza, thurisazStanza, ansuzStanza, raidoStanza, kaunanStanza, geboStanza, wunjoStanza, laguzStanza],
  legends: [odin, reginn],
  inscriptions: [elgesem],
  bindrunes: [],
};
