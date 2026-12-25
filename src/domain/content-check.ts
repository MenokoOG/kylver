import type { z } from "zod";

import {
  articleSchema,
  bindruneSchema,
  godSchema,
  inscriptionSchema,
  legendSchema,
  loreSchema,
  poemSchema,
  realmSchema,
  RUNE_IDS,
  runeSchema,
  sourceSchema,
  stanzaSchema,
  type Content,
} from "./content-schema.ts";

const RUNES_PER_GROUP = 8;

/** Returns one message per problem. An empty list means the content is fit to publish. */
export function checkContent(content: Content): string[] {
  const shape = [
    ...checkShape("sources", sourceSchema, content.sources),
    ...checkShape("runes", runeSchema, content.runes),
    ...checkShape("poems", poemSchema, content.poems),
    ...checkShape("stanzas", stanzaSchema, content.stanzas),
    ...checkShape("legends", legendSchema, content.legends),
    ...checkShape("inscriptions", inscriptionSchema, content.inscriptions),
    ...checkShape("bindrunes", bindruneSchema, content.bindrunes),
    ...checkShape("gods", godSchema, content.gods),
    ...checkShape("lore", loreSchema, content.lore),
    ...checkShape("realms", realmSchema, content.realms),
    ...checkShape("articles", articleSchema, content.articles),
  ];
  // The checks below trust the shape, so a malformed file is reported on its own first.
  if (shape.length > 0) return shape;

  return [
    ...checkDuplicateIds(content),
    ...checkSources(content),
    ...checkRunes(content),
    ...checkStanzas(content),
    ...checkRuneReferences(content),
    ...checkInscriptions(content),
    ...checkGodReferences(content),
  ];
}

function checkShape(kind: string, schema: z.ZodType, entries: readonly unknown[]): string[] {
  return entries.flatMap((entry, index) => {
    const result = schema.safeParse(entry);
    if (result.success) return [];
    return result.error.issues.map(
      (issue) => `${kind}[${nameOf(entry, index)}] ${issue.path.join(".")}: ${issue.message}`,
    );
  });
}

function nameOf(entry: unknown, index: number): string {
  if (typeof entry === "object" && entry !== null) {
    if ("id" in entry && typeof entry.id === "string") return entry.id;
    if ("runeId" in entry && typeof entry.runeId === "string") return entry.runeId;
  }
  return String(index);
}

function checkDuplicateIds(content: Content): string[] {
  const { sources, runes, poems, legends, inscriptions, bindrunes, gods, lore, realms, articles } = content;
  return Object.entries({ sources, runes, poems, legends, inscriptions, bindrunes, gods, lore, realms, articles }).flatMap(([kind, entries]) => {
    const seen = new Set<string>();
    return entries.flatMap(({ id }) => {
      if (seen.has(id)) return [`${kind}[${id}] id is used more than once`];
      seen.add(id);
      return [];
    });
  });
}

function checkSources(content: Content): string[] {
  const known = new Set(content.sources.map((source) => source.id));
  const { runes, poems, stanzas, legends, inscriptions, bindrunes, gods, lore, realms, articles } = content;
  const missing = Object.entries({ runes, poems, stanzas, legends, inscriptions, bindrunes, gods, lore, realms, articles }).flatMap(([kind, entries]) =>
    entries.flatMap((entry, index) =>
      citedSourceIds(entry)
        .filter((sourceId) => !known.has(sourceId))
        .map((sourceId) => `${kind}[${nameOf(entry, index)}] cites "${sourceId}", which isn't in content/sources.ts`),
    ),
  );
  const wikipedia = content.sources
    .filter((source) => source.url !== undefined && /(^|\.)wikipedia\.org$/.test(new URL(source.url).hostname))
    .map((source) => `sources[${source.id}] Wikipedia is a lead, never the citation`);
  return [...missing, ...wikipedia];
}

/** Walks the whole entry, so a claim added to any content type later is covered without a change here. */
function citedSourceIds(value: unknown): string[] {
  if (Array.isArray(value)) return value.flatMap(citedSourceIds);
  if (typeof value !== "object" || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) =>
    key === "sourceId" && typeof child === "string" ? [child] : citedSourceIds(child),
  );
}

function checkRunes(content: Content): string[] {
  const withStanza = new Set(content.stanzas.map((stanza) => stanza.runeId));
  return content.runes.flatMap((rune) => {
    const order = RUNE_IDS.indexOf(rune.id) + 1;
    const group = Math.ceil(order / RUNES_PER_GROUP);
    const problems: string[] = [];
    if (rune.order !== order) problems.push(`runes[${rune.id}] order should be ${order}`);
    if (rune.group !== group) problems.push(`runes[${rune.id}] group should be ${group}`);
    if (!withStanza.has(rune.id)) problems.push(`runes[${rune.id}] has no poem stanza`);
    if (rune.variants.length > 0 && rune.variantNote === undefined) {
      problems.push(`runes[${rune.id}] has a variant shape with no variantNote to cite it`);
    }
    return problems;
  });
}

function checkStanzas(content: Content): string[] {
  const dated = new Set(content.poems.map((poem) => poem.id));
  return content.stanzas
    .filter((stanza) => !dated.has(stanza.poem))
    .map((stanza) => `stanzas[${stanza.runeId}] is from the ${stanza.poem} poem, which has no file in content/poems`);
}

function checkRuneReferences(content: Content): string[] {
  const written = new Set<string>(content.runes.map((rune) => rune.id));
  const references = [
    ...content.stanzas.map((stanza) => ({ from: "stanzas", runeIds: [stanza.runeId] })),
    ...content.legends.map(({ id, runeIds }) => ({ from: `legends[${id}]`, runeIds })),
    ...content.inscriptions.map(({ id, runeIds }) => ({ from: `inscriptions[${id}]`, runeIds })),
    ...content.bindrunes.map(({ id, runeIds }) => ({ from: `bindrunes[${id}]`, runeIds })),
    ...content.gods.map(({ id, runeIds }) => ({ from: `gods[${id}]`, runeIds })),
    ...content.lore.map(({ id, runeIds }) => ({ from: `lore[${id}]`, runeIds })),
  ];
  return references.flatMap(({ from, runeIds }) =>
    [...new Set(runeIds)]
      .filter((runeId) => !written.has(runeId))
      .map((runeId) => `${from} uses ${runeId}, which has no file in content/runes`),
  );
}

function checkInscriptions(content: Content): string[] {
  const letters = new Map(content.runes.map((rune) => [rune.id, rune.transliteration]));
  const taught = new Set(
    content.inscriptions.filter(({ use }) => use !== "test").map(({ transliteration }) => transliteration),
  );
  return content.inscriptions.flatMap((inscription) => {
    const { id, runeIds, transliteration, use, reading } = inscription;
    const problems: string[] = [];
    const spelled = runeIds.map((runeId) => letters.get(runeId) ?? "?").join("");
    if (spelled !== transliteration) {
      problems.push(`inscriptions[${id}] runes spell "${spelled}", but the transliteration is "${transliteration}"`);
    }
    if (use === "test" && reading.label === "disputed") {
      problems.push(`inscriptions[${id}] has a disputed reading, so it can't be in the test`);
    }
    if (use === "test" && taught.has(transliteration)) {
      problems.push(`inscriptions[${id}] is in the test, but learners already see "${transliteration}" in lessons or practice`);
    }
    return problems;
  });
}

function checkGodReferences(content: Content): string[] {
  const known = new Set(content.gods.map((god) => god.id));
  return content.lore.flatMap(({ id, godIds }) =>
    godIds.filter((godId) => !known.has(godId)).map((godId) => `lore[${id}] names ${godId}, which has no file in content/gods`),
  );
}
