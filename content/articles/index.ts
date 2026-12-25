import type { Article } from "../../src/domain/content-schema.ts";
import { nineWorlds } from "./nine-worlds.ts";
import { yggdrasil } from "./yggdrasil.ts";
import { vegvisir } from "./vegvisir.ts";

export const articles: Article[] = [nineWorlds, yggdrasil, vegvisir];
