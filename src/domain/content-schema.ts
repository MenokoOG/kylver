import { z } from "zod";

import "./zod-setup.ts";

/** The 24 runes in teaching order. Saved progress refers to these ids, so a rename needs an entry in progress.ts. */
export const RUNE_IDS = [
  "fehu", "uruz", "thurisaz", "ansuz", "raidho", "kenaz", "gebo", "wunjo",
  "hagalaz", "nauthiz", "isa", "jera", "eihwaz", "perthro", "algiz", "sowilo",
  "tiwaz", "berkano", "ehwaz", "mannaz", "laguz", "ingwaz", "dagaz", "othala",
] as const;

const text = z.string().trim().min(1);
const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase words joined by hyphens");
export const runeIdSchema = z.enum(RUNE_IDS);

/**
 * Pages are left out only for sources without them, such as a data file. `section` names a part of
 * a work, such as a poem in the Edda, where the entry gives no page.
 */
const citation = z.strictObject({ sourceId: id, pages: text.optional(), section: text.optional() });
const citations = z.array(citation).min(1, "needs at least one citation");

export const claimSchema = z.strictObject({
  text,
  label: z.enum(["historical", "disputed", "modern"]),
  citations,
});

export const sourceSchema = z.strictObject({
  id,
  author: text,
  title: text,
  publisher: text,
  year: z.int(),
  url: z.url({ protocol: /^https$/ }).optional(),
  rightsNote: text,
});

const coordinate = z.int().min(0).max(100);
const strokes = z.array(z.array(z.tuple([coordinate, coordinate])).min(2)).min(1);

export const runeSchema = z.strictObject({
  id: runeIdSchema,
  order: z.int().min(1).max(24),
  group: z.int().min(1).max(3),
  glyph: z.string().regex(/^[\u16A0-\u16EA]$/, "must be one runic character"),
  transliteration: text,
  name: claimSchema,
  gloss: claimSchema,
  soundNote: text,
  strokes,
  variants: z.array(strokes),
  /** Says where each variant shape comes from. Required when there is one. */
  variantNote: claimSchema.optional(),
});

const poemId = z.enum(["old-english", "norwegian", "icelandic"]);

/** The poems come long after the Elder Futhark, so each one carries a claim that says when. */
export const poemSchema = z.strictObject({ id: poemId, title: text, dating: claimSchema });

export const stanzaSchema = z.strictObject({
  runeId: runeIdSchema,
  poem: poemId,
  originalText: text,
  translation: text,
  translator: text,
  citations,
  note: claimSchema.optional(),
});

export const legendSchema = z.strictObject({
  id,
  runeIds: z.array(runeIdSchema).min(1),
  figure: text,
  retelling: z.array(claimSchema).min(1),
});

export const inscriptionSchema = z.strictObject({
  id,
  object: text,
  findPlace: text,
  dating: claimSchema,
  direction: z.enum(["left-to-right", "right-to-left"]),
  runeIds: z.array(runeIdSchema).min(1),
  transliteration: text,
  reading: claimSchema,
  meaning: claimSchema,
  use: z.enum(["lesson", "practice", "test"]),
});

export const bindruneSchema = z.strictObject({
  id,
  runeIds: z.array(runeIdSchema).min(2),
  mode: z.enum(["ligature", "stacked"]),
  origin: claimSchema,
});

/** A god or other being from the owner's data. `runeIds` are the runes that data links it to. */
export const godSchema = z.strictObject({
  id,
  name: text,
  group: text,
  functions: z.array(text).min(1),
  domains: z.array(text).min(1),
  summary: claimSchema,
  runeIds: z.array(runeIdSchema),
});

/** A short study note from the owner's data, tied to the gods and runes it names. */
export const loreSchema = z.strictObject({
  id,
  title: text,
  body: claimSchema,
  tags: z.array(text),
  godIds: z.array(id),
  runeIds: z.array(runeIdSchema),
});

/** One of the nine worlds as Bellows lists them. Each claim says what one named text tells of it. */
export const realmSchema = z.strictObject({
  id,
  order: z.int().min(1).max(9),
  name: text,
  /** The spelling Bellows prints, when it differs. */
  alsoSpelled: text.optional(),
  /** Whose world it is, in a word or two. */
  of: text,
  claims: z.array(claimSchema).min(1),
});

/** A short cited piece that isn't about one rune, god or world. */
export const articleSchema = z.strictObject({ id, title: text, claims: z.array(claimSchema).min(1) });

export type RuneId = z.infer<typeof runeIdSchema>;
export type Claim = z.infer<typeof claimSchema>;
export type Source = z.infer<typeof sourceSchema>;
export type Rune = z.infer<typeof runeSchema>;
export type Poem = z.infer<typeof poemSchema>;
export type Stanza = z.infer<typeof stanzaSchema>;
export type Legend = z.infer<typeof legendSchema>;
export type Inscription = z.infer<typeof inscriptionSchema>;
export type Bindrune = z.infer<typeof bindruneSchema>;
export type God = z.infer<typeof godSchema>;
export type Lore = z.infer<typeof loreSchema>;
export type Realm = z.infer<typeof realmSchema>;
export type Article = z.infer<typeof articleSchema>;

export interface Content {
  sources: Source[];
  runes: Rune[];
  poems: Poem[];
  stanzas: Stanza[];
  legends: Legend[];
  inscriptions: Inscription[];
  bindrunes: Bindrune[];
  gods: God[];
  lore: Lore[];
  realms: Realm[];
  articles: Article[];
}
