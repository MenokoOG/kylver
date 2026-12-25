import { formatCitations } from "../citation.ts";
import type { Claim, Content } from "../content-schema.ts";

export type PassageKind = "rune" | "poem" | "legend" | "inscription" | "god" | "lore" | "world" | "article";

/** One claim from the checked content, in the form the tutor searches and cites. */
export interface Passage {
  /** Stable within a build, such as "rune:ansuz:meaning". */
  id: string;
  kind: PassageKind;
  /** The entry the claim belongs to, such as "rune:ansuz". Passages of one entry are kept from crowding a result. */
  entry: string;
  title: string;
  label: Claim["label"];
  text: string;
  /** The claim's citations, written out. */
  cites: string;
  /** The page in Kylver that shows the claim. */
  href: string;
  /** What the entry is called, for a question that names it. */
  names: string[];
  /** Words that help find the passage and are not part of the claim. */
  keywords: string[];
  /** Entries this one is tied to in the content. */
  links: string[];
  /** Passages that must go along whenever this one is used. */
  requires: string[];
  /** Said beside the claim wherever it is used, so a later source is never taken for an Elder Futhark one. */
  context?: string;
}

const LATER_POEM = "The rune poems are much later than the Elder Futhark.";
const LATER_SOURCE = "Its sources are far later than the Elder Futhark.";
const MODERN_NOTE = "A modern study note from the Elder Futhark Academy data.";

/** Where each article is shown. An article with no page here is left out of the corpus, and a test says so. */
export const ARTICLE_PAGES: Readonly<Record<string, string>> = {
  "nine-worlds": "/realms",
  yggdrasil: "/realms#yggdrasil",
  vegvisir: "/vegvisir",
};

const bare = (name: string) => name.replace(/\.$/, "");

/** Every claim in the content as a passage. Pure, and the same for every visitor. */
export function buildCorpus(content: Content): Passage[] {
  const cite = (citations: Claim["citations"]) => formatCitations(citations, content.sources);
  const passages: Passage[] = [];

  for (const rune of content.runes) {
    // Titles and text name the rune in letters. Kylver draws runes from strokes, and a device may have no font for them.
    const name = bare(rune.name.text);
    const entry = `rune:${rune.id}`;
    const gods = content.gods.filter((god) => god.runeIds.includes(rune.id));
    const base = {
      kind: "rune" as const,
      entry,
      href: `/rune/${rune.id}`,
      names: [rune.id, name, rune.glyph],
      keywords: ["rune"],
      links: gods.map((god) => `god:${god.id}`),
      requires: [],
    };
    passages.push({
      ...base,
      id: `${entry}:sound`,
      title: `${name}: sound and place in the row`,
      label: rune.name.label,
      text: `${name} is rune ${rune.order} of 24, in group ${rune.group} of 3. Its sound is ${rune.soundNote}. In Latin letters it is written "${rune.transliteration}".`,
      cites: cite(rune.name.citations),
      keywords: ["rune", "sound", "letter", "pronounce"],
    });
    passages.push({
      ...base,
      id: `${entry}:meaning`,
      title: `${name}: meaning`,
      label: rune.gloss.label,
      text: rune.gloss.text,
      cites: cite(rune.gloss.citations),
    });
    if (rune.variantNote) {
      passages.push({
        ...base,
        id: `${entry}:shapes`,
        title: `${name}: other shapes`,
        label: rune.variantNote.label,
        text: rune.variantNote.text,
        cites: cite(rune.variantNote.citations),
        keywords: ["rune", "shape", "form", "variant"],
      });
    }
    for (const stanza of content.stanzas.filter((entry_) => entry_.runeId === rune.id)) {
      const poem = content.poems.find(({ id }) => id === stanza.poem);
      passages.push({
        ...base,
        id: `${entry}:stanza:${stanza.poem}`,
        title: `${name}: stanza from ${poem?.title ?? "a rune poem"}, translated by ${stanza.translator}`,
        // The stanza is a source text with a citation. The poem's date travels with it as its own passage.
        label: "historical",
        text: stanza.translation.replaceAll("\n", " / "),
        cites: cite(stanza.citations),
        keywords: ["rune", "poem", "stanza", "verse"],
        requires: poem ? [`poem:${poem.id}:dating`] : [],
        context: LATER_POEM,
      });
    }
  }

  for (const poem of content.poems) {
    passages.push({
      id: `poem:${poem.id}:dating`,
      kind: "poem",
      entry: `poem:${poem.id}`,
      title: `${poem.title}: when it was written`,
      label: poem.dating.label,
      text: poem.dating.text,
      cites: cite(poem.dating.citations),
      href: "/lore",
      names: [poem.title],
      keywords: ["poem", "dating", "written"],
      links: [],
      requires: [],
      context: LATER_POEM,
    });
  }

  for (const legend of content.legends) {
    legend.retelling.forEach((claim, at) => {
      passages.push({
        id: `legend:${legend.id}:${at + 1}`,
        kind: "legend",
        entry: `legend:${legend.id}`,
        title: `The story of ${legend.figure}`,
        label: claim.label,
        text: claim.text,
        cites: cite(claim.citations),
        href: `/rune/${legend.runeIds[0] ?? ""}`,
        names: [legend.figure],
        keywords: ["story", "legend"],
        links: legend.runeIds.map((id) => `rune:${id}`),
        requires: [],
      });
    });
  }

  for (const inscription of content.inscriptions) {
    const parts = { dating: inscription.dating, reading: inscription.reading, meaning: inscription.meaning };
    for (const [part, claim] of Object.entries(parts)) {
      passages.push({
        id: `inscription:${inscription.id}:${part}`,
        kind: "inscription",
        entry: `inscription:${inscription.id}`,
        title: `The inscription "${inscription.transliteration}" from ${inscription.findPlace}: ${part}`,
        label: claim.label,
        text: claim.text,
        cites: cite(claim.citations),
        href: `/rune/${inscription.runeIds[0] ?? ""}`,
        names: [inscription.id, inscription.transliteration],
        keywords: ["inscription", "stone", "carved", "read", inscription.object],
        links: inscription.runeIds.map((id) => `rune:${id}`),
        requires: [],
      });
    }
  }

  for (const god of content.gods) {
    passages.push({
      id: `god:${god.id}:summary`,
      kind: "god",
      entry: `god:${god.id}`,
      title: `${god.name}, of the ${god.group}`,
      label: god.summary.label,
      text: god.summary.text,
      cites: cite(god.summary.citations),
      href: `/gods/${god.id}`,
      names: [god.id, god.name],
      keywords: ["god", god.group, ...god.functions, ...god.domains],
      links: [...god.runeIds.map((id) => `rune:${id}`), ...content.lore.filter((entry) => entry.godIds.includes(god.id)).map((entry) => `lore:${entry.id}`)],
      requires: [],
      context: MODERN_NOTE,
    });
    const linked = content.runes.filter((rune) => god.runeIds.includes(rune.id));
    if (linked.length > 0) {
      passages.push({
        id: `god:${god.id}:runes`,
        kind: "god",
        entry: `god:${god.id}`,
        title: `${god.name}: linked runes`,
        // The links are the academy data's own, so they carry its label and its source.
        label: "modern",
        text: `The Elder Futhark Academy data links ${god.name} to ${linked.length === 1 ? "this rune" : "these runes"}: ${linked.map((rune) => `${bare(rune.name.text)}`).join(", ")}.`,
        cites: cite([{ sourceId: "academy-lore" }]),
        href: `/gods/${god.id}`,
        names: [god.id, god.name],
        keywords: ["god", "rune", "linked", "tied"],
        links: [],
        requires: [],
        context: MODERN_NOTE,
      });
    }
  }

  for (const entry of content.lore) {
    passages.push({
      id: `lore:${entry.id}:note`,
      kind: "lore",
      entry: `lore:${entry.id}`,
      title: entry.title,
      label: entry.body.label,
      text: entry.body.text,
      cites: cite(entry.body.citations),
      href: `/lore/${entry.id}`,
      names: [entry.title],
      keywords: ["lore", ...entry.tags],
      links: [...entry.godIds.map((id) => `god:${id}`), ...entry.runeIds.map((id) => `rune:${id}`)],
      requires: [],
      context: MODERN_NOTE,
    });
  }

  for (const realm of content.realms) {
    realm.claims.forEach((claim, at) => {
      passages.push({
        id: `world:${realm.id}:${at + 1}`,
        kind: "world",
        entry: `world:${realm.id}`,
        title: `${realm.name}, world of ${realm.of}`,
        label: claim.label,
        text: claim.text,
        cites: cite(claim.citations),
        href: `/realms#${realm.id}`,
        names: [realm.id, realm.name, ...(realm.alsoSpelled === undefined ? [] : [realm.alsoSpelled])],
        keywords: ["world", "nine", "edda"],
        links: ["article:nine-worlds"],
        requires: [],
        context: LATER_SOURCE,
      });
    });
  }

  for (const article of content.articles) {
    const href = ARTICLE_PAGES[article.id];
    if (href === undefined) continue;
    article.claims.forEach((claim, at) => {
      passages.push({
        id: `article:${article.id}:${at + 1}`,
        kind: "article",
        entry: `article:${article.id}`,
        title: article.title,
        label: claim.label,
        text: claim.text,
        cites: cite(claim.citations),
        href,
        names: [article.id, article.title],
        keywords: [],
        links: [],
        requires: [],
        context: LATER_SOURCE,
      });
    });
  }

  return passages;
}
