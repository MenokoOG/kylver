import type { Realm } from "../../src/domain/content-schema.ts";
import { asgard } from "./asgard.ts";
import { vanaheim } from "./vanaheim.ts";
import { alfheim } from "./alfheim.ts";
import { midgard } from "./midgard.ts";
import { jotunheim } from "./jotunheim.ts";
import { muspelheim } from "./muspelheim.ts";
import { svartalfaheim } from "./svartalfaheim.ts";
import { niflheim } from "./niflheim.ts";
import { nithavellir } from "./nithavellir.ts";

export const realms: Realm[] = [asgard, vanaheim, alfheim, midgard, jotunheim, muspelheim, svartalfaheim, niflheim, nithavellir];
