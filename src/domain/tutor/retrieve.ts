import type { Passage } from "./corpus.ts";
import { nearest, words } from "./text.ts";

/** How many passages one question may bring back, before any that must travel with them. */
export const MAX_PASSAGES = 8;
/** A question that scores below this found nothing worth showing. */
const FLOOR = 2.2;
const PER_ENTRY = 4;
/** A passage has to score at least this share of the best one. */
const NEAR_BEST = 0.4;
const LINKED = 2;
const TITLE_WEIGHT = 2;
const NAME_WEIGHT = 3;
const EARLIER_WEIGHT = 0.5;
/** Added to every passage of an entry the question names. */
const NAMED = 6;
const K1 = 1.2;
const B = 0.75;

interface Indexed {
  passage: Passage;
  counts: Map<string, number>;
  length: number;
}

export interface Index {
  docs: Indexed[];
  /** In how many passages each word appears. */
  spread: Map<string, number>;
  averageLength: number;
  /** A word that names an entry, and the entries it names. */
  named: Map<string, Set<string>>;
}

export interface Found {
  passage: Passage;
  score: number;
}

/** Counts the words of every passage once, so each question is a few lookups. */
export function buildIndex(passages: readonly Passage[]): Index {
  const spread = new Map<string, number>();
  const named = new Map<string, Set<string>>();
  const docs = passages.map((passage) => {
    const counts = new Map<string, number>();
    const add = (text: string, weight: number) => {
      for (const word of words(text)) counts.set(word, (counts.get(word) ?? 0) + weight);
    };
    add(passage.text, 1);
    add(passage.title, TITLE_WEIGHT);
    add(passage.keywords.join(" "), 1);
    for (const name of passage.names) {
      add(name, NAME_WEIGHT);
      for (const word of words(name)) named.set(word, (named.get(word) ?? new Set()).add(passage.entry));
    }
    for (const word of counts.keys()) spread.set(word, (spread.get(word) ?? 0) + 1);
    return { passage, counts, length: [...counts.values()].reduce((sum, count) => sum + count, 0) };
  });
  // A word that names many entries, such as "rune" or "world", names none in particular.
  for (const [word, entries] of named) if (entries.size > 3) named.delete(word);
  const averageLength = docs.reduce((sum, doc) => sum + doc.length, 0) / Math.max(1, docs.length);
  return { docs, spread, averageLength, named };
}

/** The question's words with a weight each. An unknown word is swapped for the nearest known one. */
function queryWeights(index: Index, question: string, earlier: string | undefined): Map<string, number> {
  const weights = new Map<string, number>();
  const add = (text: string, weight: number) => {
    for (const word of words(text)) {
      const known = index.spread.has(word) ? word : nearest(word, index.spread.keys());
      if (known !== undefined) weights.set(known, Math.max(weights.get(known) ?? 0, weight));
    }
  };
  if (earlier !== undefined) add(earlier, EARLIER_WEIGHT);
  add(question, 1);
  return weights;
}

/**
 * The passages that best match a question, best first. `earlier` is the learner's message before
 * this one, so "and its sound?" still finds the rune. Nothing is returned when nothing matches.
 */
export function retrieve(index: Index, question: string, earlier?: string, limit: number = MAX_PASSAGES): Found[] {
  const weights = queryWeights(index, question, earlier);
  const total = index.docs.length;
  const namedEntries = new Map<string, number>();
  for (const [word, weight] of weights) {
    for (const entry of index.named.get(word) ?? []) namedEntries.set(entry, Math.max(namedEntries.get(entry) ?? 0, weight));
  }

  const scored = index.docs
    .map(({ passage, counts, length }): Found => {
      let score = 0;
      for (const [word, weight] of weights) {
        const count = counts.get(word);
        if (count === undefined) continue;
        const inDocs = index.spread.get(word) ?? 0;
        const rarity = Math.log(1 + (total - inDocs + 0.5) / (inDocs + 0.5));
        score += weight * rarity * ((count * (K1 + 1)) / (count + K1 * (1 - B + (B * length) / index.averageLength)));
      }
      return { passage, score: score + NAMED * (namedEntries.get(passage.entry) ?? 0) };
    })
    .filter(({ score }) => score >= FLOOR)
    .toSorted((a, b) => b.score - a.score || a.passage.id.localeCompare(b.passage.id));
  // A passage far behind the best one matched on a common word only.
  const best = scored[0]?.score ?? 0;

  const chosen: Found[] = [];
  const perEntry = new Map<string, number>();
  for (const found of scored) {
    if (chosen.length >= limit || found.score < best * NEAR_BEST) break;
    const used = perEntry.get(found.passage.entry) ?? 0;
    if (used >= PER_ENTRY) continue;
    perEntry.set(found.passage.entry, used + 1);
    chosen.push(found);
  }
  if (chosen.length === 0) return [];

  // The best entries bring one passage each from an entry the content ties them to, when there is room.
  const has = (id: string) => chosen.some(({ passage }) => passage.id === id);
  const linked = [...new Set(chosen.slice(0, 2).flatMap(({ passage }) => passage.links))].filter((entry) => !perEntry.has(entry));
  for (const entry of linked.slice(0, LINKED)) {
    // For a rune, its meaning says more than its place in the row.
    const neighbor = index.docs.find(({ passage }) => passage.id === `${entry}:meaning`) ?? index.docs.find(({ passage }) => passage.entry === entry);
    if (neighbor && chosen.length < limit) chosen.push({ passage: neighbor.passage, score: 0 });
  }
  // A passage that must not be read alone, such as a poem stanza, brings what goes with it.
  for (const id of chosen.flatMap(({ passage }) => passage.requires)) {
    const needed = index.docs.find(({ passage }) => passage.id === id);
    if (needed && !has(id)) chosen.push({ passage: needed.passage, score: 0 });
  }
  return chosen;
}
