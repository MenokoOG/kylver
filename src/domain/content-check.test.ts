import { describe, expect, test } from "vitest";

import { content as published } from "../../content/index.ts";
import { checkContent } from "./content-check.ts";
import type { Content } from "./content-schema.ts";

/** A deep copy of the real content with one thing broken. */
function broken(change: (content: Content) => void): string[] {
  const copy = structuredClone(published);
  change(copy);
  return checkContent(copy);
}

function first<T>(entries: T[]): T {
  const entry = entries[0];
  if (entry === undefined) throw new Error("the published content is empty");
  return entry;
}

test("the published content has no problems", () => {
  expect(checkContent(published)).toEqual([]);
});

describe("shape", () => {
  test("a claim with no citation is refused", () => {
    expect(broken((c) => { first(c.runes).name.citations = []; }))
      .toEqual(["runes[fehu] name.citations: needs at least one citation"]);
  });

  test("a legend with no citation is refused", () => {
    expect(broken((c) => { first(first(c.legends).retelling).citations = []; }))
      .toEqual(["legends[odin] retelling.0.citations: needs at least one citation"]);
  });

  test("a claim with no label is refused", () => {
    const problems = broken((c) => { Reflect.deleteProperty(first(c.runes).gloss, "label"); });
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("runes[fehu] gloss.label");
  });

  test("a stroke point outside the 100 by 100 grid is refused", () => {
    const problems = broken((c) => { first(c.runes).strokes = [[[0, 0], [0, 101]]]; });
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("runes[fehu] strokes.0.1.1");
  });

  test("a stanza and an unnamed entry are still identified in the message", () => {
    expect(broken((c) => { first(c.stanzas).translation = " "; })[0]).toContain("stanzas[fehu] translation");
    expect(broken((c) => { Reflect.deleteProperty(first(c.sources), "id"); })[0]).toContain("sources[0] id");
  });
});

describe("sources", () => {
  test("a citation of an unknown source is refused, wherever it sits", () => {
    expect(broken((c) => { first(first(c.inscriptions).meaning.citations).sourceId = "nobody-1900"; }))
      .toEqual(['inscriptions[elgesem] cites "nobody-1900", which isn\'t in content/sources.ts']);
  });

  test("Wikipedia can't be a source", () => {
    expect(broken((c) => { first(c.sources).url = "https://en.wikipedia.org/wiki/Alu_(runic)"; }))
      .toEqual(["sources[academy] Wikipedia is a lead, never the citation"]);
  });
});

describe("runes", () => {
  test("an id can't be used twice", () => {
    expect(broken((c) => { c.runes.push(first(c.runes)); })).toContain("runes[fehu] id is used more than once");
  });

  test("order and group have to match the rune row", () => {
    expect(broken((c) => { Object.assign(first(c.runes), { order: 3, group: 2 }); }))
      .toEqual(["runes[fehu] order should be 1", "runes[fehu] group should be 1"]);
  });

  test("a variant shape with nothing to cite it is refused", () => {
    expect(broken((c) => { first(c.runes).variants = [[[[30, 95], [30, 5]]]]; }))
      .toEqual(["runes[fehu] has a variant shape with no variantNote to cite it"]);
  });

  test("every stanza's poem needs a dated entry", () => {
    expect(broken((c) => { c.poems = []; }))
      .toContain("stanzas[fehu] is from the old-english poem, which has no file in content/poems");
  });

  test("every rune needs a stanza", () => {
    expect(broken((c) => { c.stanzas.shift(); })).toEqual(["runes[fehu] has no poem stanza"]);
  });

  test("a bindrune can't use a rune that isn't written yet", () => {
    const problems = broken((c) => {
      c.runes = c.runes.filter(({ id }) => id !== "tiwaz");
      c.stanzas = c.stanzas.filter(({ runeId }) => runeId !== "tiwaz");
      c.bindrunes.push({
        id: "sample",
        runeIds: ["tiwaz", "tiwaz"],
        mode: "stacked",
        origin: first(c.runes).name,
      });
    });
    expect(problems).toEqual([
      "bindrunes[sample] uses tiwaz, which has no file in content/runes",
      "gods[tyr] uses tiwaz, which has no file in content/runes",
      "gods[mani] uses tiwaz, which has no file in content/runes",
      "lore[tyr-oaths-and-tiwaz] uses tiwaz, which has no file in content/runes",
      "lore[valkyries-and-choice] uses tiwaz, which has no file in content/runes",
    ]);
  });
});

describe("inscriptions", () => {
  test("the runes have to spell the transliteration", () => {
    expect(broken((c) => { first(c.inscriptions).runeIds.reverse(); }))
      .toEqual(['inscriptions[elgesem] runes spell "ula", but the transliteration is "alu"']);
  });

  test("a disputed reading can't be in the test", () => {
    expect(broken((c) => {
      const inscription = first(c.inscriptions);
      inscription.use = "test";
      inscription.reading.label = "disputed";
    })).toEqual(["inscriptions[elgesem] has a disputed reading, so it can't be in the test"]);
  });

  test("the test can't reuse a word learners have already seen", () => {
    expect(broken((c) => {
      c.inscriptions.push({ ...first(c.inscriptions), id: "another-alu", use: "test" });
    })).toEqual([
      'inscriptions[another-alu] is in the test, but learners already see "alu" in lessons or practice',
    ]);
  });
});

describe("gods and lore", () => {
  test("a god summary with no citation is refused", () => {
    expect(broken((c) => { first(c.gods).summary.citations = []; }))
      .toEqual(["gods[odinn] summary.citations: needs at least one citation"]);
  });

  test("lore can't name a god that isn't written", () => {
    expect(broken((c) => { first(c.lore).godIds.push("nobody"); }))
      .toEqual(["lore[divine-society] names nobody, which has no file in content/gods"]);
  });

  test("lore and gods can't cite a source that isn't listed", () => {
    expect(broken((c) => { first(c.lore).body.citations = [{ sourceId: "missing", section: "somewhere" }]; }))
      .toEqual(['lore[divine-society] cites "missing", which isn\'t in content/sources.ts']);
  });

  test("two gods can't share an id", () => {
    expect(broken((c) => { c.gods.push(first(c.gods)); })).toEqual(["gods[odinn] id is used more than once"]);
  });
});

describe("realms and articles", () => {
  test("a realm claim with no citation is refused", () => {
    expect(broken((c) => { first(first(c.realms).claims).citations = []; }))
      .toEqual(["realms[asgard] claims.0.citations: needs at least one citation"]);
  });

  test("an article can't cite a source that isn't listed, and needs a label", () => {
    expect(broken((c) => { first(first(c.articles).claims).citations = [{ sourceId: "missing" }]; }))
      .toEqual(['articles[nine-worlds] cites "missing", which isn\'t in content/sources.ts']);
    expect(broken((c) => { Object.assign(first(first(c.articles).claims), { label: "true" }); })[0])
      .toContain("articles[nine-worlds] claims.0.label");
  });

  test("two realms can't share an id, and there are at most nine places", () => {
    expect(broken((c) => { c.realms.push(first(c.realms)); })).toEqual(["realms[asgard] id is used more than once"]);
    expect(broken((c) => { first(c.realms).order = 10; })[0]).toContain("realms[asgard] order");
  });
});
