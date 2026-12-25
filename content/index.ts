import type { Content } from "../src/domain/content-schema.ts";
import { articles } from "./articles/index.ts";
import { gods } from "./gods/index.ts";
import { elgesem } from "./inscriptions/elgesem.ts";
import { frodi } from "./legends/frodi.ts";
import { odin } from "./legends/odin.ts";
import { lore } from "./lore/index.ts";
import { reginn } from "./legends/reginn.ts";
import { realms } from "./realms/index.ts";
import { oldEnglishPoem } from "./poems/old-english.ts";
import { hagalaz, hagalazStanza } from "./runes/hagalaz.ts";
import { nauthiz, nauthizStanza } from "./runes/nauthiz.ts";
import { isa, isaStanza } from "./runes/isa.ts";
import { jera, jeraStanza } from "./runes/jera.ts";
import { eihwaz, eihwazStanza } from "./runes/eihwaz.ts";
import { perthro, perthroStanza } from "./runes/perthro.ts";
import { algiz, algizStanza } from "./runes/algiz.ts";
import { sowilo, sowiloStanza } from "./runes/sowilo.ts";
import { ansuz, ansuzStanza } from "./runes/ansuz.ts";
import { fehu, fehuStanza } from "./runes/fehu.ts";
import { gebo, geboStanza } from "./runes/gebo.ts";
import { kenaz, kenazStanza } from "./runes/kenaz.ts";
import { laguz, laguzStanza } from "./runes/laguz.ts";
import { raidho, raidhoStanza } from "./runes/raidho.ts";
import { thurisaz, thurisazStanza } from "./runes/thurisaz.ts";
import { uruz, uruzStanza } from "./runes/uruz.ts";
import { wunjo, wunjoStanza } from "./runes/wunjo.ts";
import { tiwaz, tiwazStanza } from "./runes/tiwaz.ts";
import { berkano, berkanoStanza } from "./runes/berkano.ts";
import { ehwaz, ehwazStanza } from "./runes/ehwaz.ts";
import { mannaz, mannazStanza } from "./runes/mannaz.ts";
import { ingwaz, ingwazStanza } from "./runes/ingwaz.ts";
import { dagaz, dagazStanza } from "./runes/dagaz.ts";
import { othala, othalaStanza } from "./runes/othala.ts";
import { sources } from "./sources.ts";

export const content: Content = {
  sources,
  runes: [fehu, uruz, thurisaz, ansuz, raidho, kenaz, gebo, wunjo, hagalaz, nauthiz, isa, jera, eihwaz, perthro, algiz, sowilo, tiwaz, berkano, ehwaz, mannaz, laguz, ingwaz, dagaz, othala],
  poems: [oldEnglishPoem],
  stanzas: [fehuStanza, uruzStanza, thurisazStanza, ansuzStanza, raidhoStanza, kenazStanza, geboStanza, wunjoStanza, hagalazStanza, nauthizStanza, isaStanza, jeraStanza, eihwazStanza, perthroStanza, algizStanza, sowiloStanza, tiwazStanza, berkanoStanza, ehwazStanza, mannazStanza, laguzStanza, ingwazStanza, dagazStanza, othalaStanza],
  legends: [odin, reginn, frodi],
  inscriptions: [elgesem],
  bindrunes: [],
  gods,
  lore,
  realms,
  articles,
};
