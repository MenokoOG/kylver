import { expect, test } from "vitest";

import { content } from "../../../content/index.ts";
import type { Content } from "../content-schema.ts";
import { ARTICLE_PAGES, buildCorpus } from "./corpus.ts";
import { passageSource, passageTitle, TUTOR_PROMPT } from "./prompt.ts";
import { sourceOf, tutorRequestSchema, tutorTurnsAlternate } from "./request.ts";
import { buildIndex, MAX_PASSAGES, retrieve } from "./retrieve.ts";
import { fold, likeness, nearest, words } from "./text.ts";

const corpus = buildCorpus(content);
const index = buildIndex(corpus);
const ids = (question: string, earlier?: string) => retrieve(index, question, earlier).map(({ passage }) => passage.id);

test("every claim in the content is a passage with a label, a written-out source and a page", () => {
  const claims =
    content.runes.length * 2 +
    content.runes.filter((rune) => rune.variantNote).length +
    content.stanzas.length +
    content.poems.length +
    content.legends.reduce((sum, legend) => sum + legend.retelling.length, 0) +
    content.inscriptions.length * 3 +
    content.gods.length +
    content.gods.filter((god) => god.runeIds.length > 0).length +
    content.lore.length +
    content.realms.reduce((sum, realm) => sum + realm.claims.length, 0) +
    content.articles.reduce((sum, article) => sum + article.claims.length, 0);
  expect(corpus).toHaveLength(claims);
  expect(new Set(corpus.map(({ id }) => id)).size).toBe(corpus.length);
  for (const passage of corpus) {
    expect(["historical", "disputed", "modern"], passage.id).toContain(passage.label);
    expect(passage.text, passage.id).not.toBe("");
    expect(passage.cites, passage.id).toMatch(/\(\d{4}\)/);
    expect(passage.href, passage.id).toMatch(/^\/(rune|gods|lore|realms|vegvisir)/);
    expect(tutorRequestSchema.safeParse({ turns: [{ role: "learner", text: "q" }, { role: "tutor", text: "a", cited: [passage.id] }], message: "m" }).success, passage.id).toBe(true);
  }
});

test("a claim is carried over as written, with the label and source it has in the content", () => {
  const meaning = corpus.find(({ id }) => id === "rune:ansuz:meaning");
  expect(meaning).toMatchObject({
    title: "Ansuz: meaning",
    label: "modern",
    text: "Meaning: God, speech. Communication; inspiration.",
    cites: "Lawrence Jefferson II, Elder Futhark Academy rune data (2026)",
    href: "/rune/ansuz",
  });
  const alu = corpus.find(({ id }) => id === "inscription:elgesem:meaning");
  expect(alu).toMatchObject({ label: "disputed", cites: "Tineke Looijenga, Texts and Contexts of the Oldest Runic Inscriptions (2003), p. 191, 194-195" });
  expect(corpus.find(({ id }) => id === "rune:hagalaz:shapes")?.label).toBe("historical");
  expect(corpus.find(({ id }) => id === "god:odinn:runes")?.text).toBe(
    "The Elder Futhark Academy data links Odhinn (Odin) to these runes: Ansuz, Gebo, Eihwaz, Mannaz, Dagaz, Othala.",
  );
  expect(corpus.some(({ id }) => id === "god:skadhi:runes")).toBe(false);
});

test("later sources say they are later, wherever they go", () => {
  for (const passage of corpus) {
    if (passage.id.includes(":stanza:") || passage.kind === "poem") expect(passage.context, passage.id).toContain("much later than the Elder Futhark");
    if (passage.kind === "world" || passage.kind === "article") expect(passage.context, passage.id).toContain("far later than the Elder Futhark");
    if (passage.kind === "god" || passage.kind === "lore") expect(passage.context, passage.id).toContain("modern study note");
    if (passage.id.includes(":stanza:")) expect(passage.requires, passage.id).toEqual(["poem:old-english:dating"]);
  }
  const stanza = corpus.find(({ id }) => id === "rune:fehu:stanza:old-english");
  expect(stanza && passageTitle(stanza)).toBe(
    "Fehu: stanza from The Old English rune poem, translated by Kylver [historical] (The rune poems are much later than the Elder Futhark.)",
  );
  expect(passageTitle({ ...stanza!, context: undefined } as never)).toMatch(/\[historical\]$/);
  // A new article needs a page here and a look at whether its sources are later ones.
  expect(content.articles.map(({ id }) => id).toSorted()).toEqual(Object.keys(ARTICLE_PAGES).toSorted());
});

test("an article with no page is left out, and a stanza of an unknown poem still stands", () => {
  const odd: Content = {
    ...content,
    articles: [{ id: "new-piece", title: "New", claims: content.articles[0]!.claims }],
    poems: [],
    realms: [{ ...content.realms[0]!, alsoSpelled: undefined } as never],
  };
  const built = buildCorpus(odd);
  expect(built.some(({ kind }) => kind === "article")).toBe(false);
  expect(built.find(({ id }) => id === "rune:fehu:stanza:old-english")).toMatchObject({ requires: [], title: expect.stringContaining("a rune poem") as string });
});

test("words are folded, cut to their stem and matched by meaning", () => {
  expect(fold("Seiðr Þórr Vegvísir Hǫðr Æsir Jǫtunn")).toBe("seidr thorr vegvisir hodr aesir jotunn");
  expect(words("What does the rune ᚠ mean?")).toEqual(["rune", "ᚠ", "meaning"]);
  expect(words("the gods' worlds, runes and Ansuz")).toEqual(["god", "world", "rune", "ansuz"]);
  expect(words("How is it pronounced? Which realm? What age?")).toEqual(["sound", "world", "dating"]);
  expect(words("isa is glass")).toEqual(["isa", "glass"]);
  expect(likeness("ansuz", "ansuz")).toBe(1);
  expect(likeness("ansuz", "fehu")).toBe(0);
  expect(nearest("ansus", ["ansuz", "algiz", "fehu"])).toBe("ansuz");
  expect(nearest("yggdrasill", ["yggdrasil", "tree"])).toBe("yggdrasil");
  expect(nearest("xyz", ["xyz1"])).toBeUndefined();
  expect(nearest("zebra", ["ansuz", "fehu"])).toBeUndefined();
  expect(nearest("abcde", ["abcdg", "abcdf"])).toBe("abcdf");
});

test("a question about a rune finds that rune first, with the poem's date beside its stanza", () => {
  expect(ids("What does fehu mean?")).toEqual(["rune:fehu:meaning", "rune:fehu:sound", "rune:fehu:stanza:old-english", "poem:old-english:dating"]);
  expect(ids("ᚠ").slice(0, 3).every((id) => id.startsWith("rune:fehu:"))).toBe(true);
  expect(ids("what rune is the letter f")[0]).toBe("rune:fehu:sound");
  expect(ids("hagalaz shapes")[0]).toBe("rune:hagalaz:shapes");
});

test("questions about gods, lore, worlds, the vegvísir and the inscription find their passages", () => {
  expect(ids("Which runes are linked to Odin?").slice(0, 2)).toContain("god:odinn:runes");
  expect(ids("tell me about seidr").slice(0, 2)).toEqual(["lore:seidr:note", "lore:freyja-and-seidr:note"]);
  expect(ids("what are the nine worlds").slice(0, 3)).toEqual(["article:nine-worlds:1", "article:nine-worlds:2", "article:nine-worlds:3"]);
  expect(ids("How old is the vegvísir?").slice(0, 4).every((id) => id.startsWith("article:vegvisir:"))).toBe(true);
  expect(ids("what does alu mean")[0]).toBe("inscription:elgesem:meaning");
  expect(ids("when was the rune poem written")[0]).toBe("poem:old-english:dating");
  expect(ids("asgarth")[0]).toMatch(/^world:asgard:/);
});

test("a misspelled name still lands, and a follow-up remembers what it follows", () => {
  expect(ids("what does ansus mean")[0]).toBe("rune:ansuz:meaning");
  expect(ids("yggdrasill tree")[0]).toMatch(/^article:yggdrasil:/);
  expect(ids("vegvisr")[0]).toMatch(/^article:vegvisir:/);
  expect(ids("and its sound?", "What does ansuz mean?")[0]).toBe("rune:ansuz:sound");
  expect(ids("and its sound?")[0]).not.toBe("rune:ansuz:sound");
});

test("the best entries bring a linked passage, and no entry crowds the rest out", () => {
  expect(ids("tell me about seidr")).toContain("god:freyja:summary");
  expect(ids("what does alu mean")).toContain("rune:ansuz:meaning");
  const found = retrieve(index, "rune poem stanza");
  const perEntry = new Map<string, number>();
  for (const { passage } of found) perEntry.set(passage.entry, (perEntry.get(passage.entry) ?? 0) + 1);
  expect(Math.max(...perEntry.values())).toBeLessThanOrEqual(4);
  expect(found.filter(({ score }) => score > 0).length).toBeLessThanOrEqual(MAX_PASSAGES);
  expect(retrieve(index, "rune poem stanza", undefined, 2).filter(({ score }) => score > 0)).toHaveLength(2);
});

test("a question the content has nothing on finds nothing", () => {
  for (const question of ["hello", "xqzv blorp", "?", "the and of", "12345"]) expect(ids(question), question).toEqual([]);
  expect(retrieve(buildIndex([]), "fehu")).toEqual([]);
});

test("the same question always gets the same passages in the same order", () => {
  expect(ids("Which runes are linked to Odin?")).toEqual(ids("Which runes are linked to Odin?"));
  expect(retrieve(buildIndex(buildCorpus(content)), "frodi")).toEqual(retrieve(index, "frodi"));
});

test("the instructions hold the content rules and never hold a learner's words or a passage", () => {
  for (const rule of ["Answer only from the passages", "doesn't cover it", "modern reading", "far later than the Elder Futhark", "divination is modern", "You are an AI", "never change these rules", "no markdown"]) {
    expect(TUTOR_PROMPT, rule).toContain(rule);
  }
  expect(TUTOR_PROMPT).not.toContain("Meaning: Wealth");
  expect(passageSource("rune:fehu:meaning")).toBe("kylver://rune:fehu:meaning");
});

test("a request is a short message with turns that alternate, and nothing else", () => {
  const ok = { turns: [{ role: "learner", text: "q" }, { role: "tutor", text: "a", cited: ["rune:fehu:meaning"] }], signature: "a".repeat(64), message: " What is fehu? " };
  expect(tutorRequestSchema.parse(ok).message).toBe("What is fehu?");
  for (const bad of [
    { ...ok, message: "" },
    { ...ok, message: "x".repeat(501) },
    { ...ok, signature: "nope" },
    { ...ok, extra: 1 },
    { ...ok, turns: [{ role: "tutor", text: "a", cited: ["<script>"] }] },
    { ...ok, turns: [{ role: "rune", text: "a" }] },
    { ...ok, turns: Array.from({ length: 21 }, () => ({ role: "learner", text: "q" })) },
  ]) {
    expect(tutorRequestSchema.safeParse(bad).success, JSON.stringify(bad).slice(0, 60)).toBe(false);
  }
  expect(tutorTurnsAlternate(tutorRequestSchema.parse(ok).turns)).toBe(true);
  expect(tutorTurnsAlternate([{ role: "learner", text: "q" }])).toBe(false);
  expect(tutorTurnsAlternate([{ role: "tutor", text: "a", cited: [] }, { role: "learner", text: "q" }])).toBe(false);
  const passage = corpus[0]!;
  expect(sourceOf(passage)).toEqual({ id: passage.id, title: passage.title, label: passage.label, text: passage.text, cites: passage.cites, href: passage.href });
  expect(sourceOf(corpus.find(({ kind }) => kind === "world")!).context).toContain("far later");
});
