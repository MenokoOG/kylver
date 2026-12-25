import { mkdtempSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { expect, test } from "vitest";

import type { Block, Inline } from "@/domain/markdown/parse";

import { GUIDE, GUIDE_DIR, guidePage, guidePages } from "./guide";

const inlineOf = (block: Block): Inline[] => {
  if (block.type === "heading" || block.type === "paragraph") return block.children;
  if (block.type === "list") return block.items.flat();
  if (block.type === "table") return [...block.head.flat(), ...block.rows.flat(2)];
  return [];
};
const linksIn = (parts: readonly Inline[]): string[] =>
  parts.flatMap((part) => (part.type === "link" ? [part.href] : part.type === "strong" ? linksIn(part.children) : []));

test("every file in docs/guide is a page, and every page has a file, a title and a summary", () => {
  const files = readdirSync(GUIDE_DIR).filter((name) => name.endsWith(".md")).map((name) => name.replace(/\.md$/, ""));
  expect(files.toSorted()).toEqual(GUIDE.map(({ slug }) => slug).toSorted());
  const pages = guidePages();
  expect(pages).toHaveLength(GUIDE.length);
  for (const page of pages) {
    expect(page.title, page.slug).not.toBe("");
    expect(page.summary, page.slug).not.toBe("");
    expect(page.blocks[0], page.slug).toMatchObject({ type: "heading", level: 1 });
  }
  expect(guidePage("getting-started")?.title).toBe("Getting started");
});

test("every link inside the guide leads to a page and a heading that exist", () => {
  const pages = guidePages();
  const headings = new Map(pages.map((page) => [page.slug as string, page.blocks.flatMap((block) => (block.type === "heading" ? [block.id] : []))]));
  for (const page of pages) {
    for (const href of page.blocks.flatMap((block) => linksIn(inlineOf(block)))) {
      const guide = /^\/docs\/([^#]+)(?:#(.+))?$/.exec(href);
      if (!guide) continue;
      expect(headings.has(guide[1] ?? ""), `${page.slug} links to ${href}`).toBe(true);
      if (guide[2]) expect(headings.get(guide[1] ?? ""), `${page.slug} links to ${href}`).toContain(guide[2]);
    }
  }
});

test("the guide has no em dashes", () => {
  for (const page of guidePages()) {
    for (const block of page.blocks) {
      const text = block.type === "code" ? "" : JSON.stringify(inlineOf(block));
      expect(text, page.slug).not.toContain("\u2014");
    }
  }
});

test("an unknown page is no page, and a file with no title is an error", () => {
  expect(guidePage("no-such-page")).toBeUndefined();
  const dir = mkdtempSync(join(tmpdir(), "kylver-guide-"));
  writeFileSync(join(dir, "getting-started.md"), "No heading here.\n");
  expect(() => guidePage("getting-started", dir)).toThrow("has no title");
});
