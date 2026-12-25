import { expect, test } from "vitest";

import { linkTarget, parseInline, parseMarkdown, plainText } from "./parse.ts";

test("headings get a level and an id, and a repeated heading gets a new id", () => {
  const blocks = parseMarkdown("# Getting started\n\n## Run it\n\n### Run it\n\n## `npm` & more!\n\n## ???");
  expect(blocks.map((block) => block.type === "heading" && [block.level, block.id])).toEqual([
    [1, "getting-started"],
    [2, "run-it"],
    [3, "run-it-2"],
    [2, "npm-more"],
    [2, "section"],
  ]);
});

test("lines run together into one paragraph until a blank line or another block", () => {
  const blocks = parseMarkdown("One line\nand the next.\n\nA second one.\n- then a list\nlast words\n## A heading");
  expect(blocks.map((block) => block.type)).toEqual(["paragraph", "paragraph", "list", "paragraph", "heading"]);
  expect(blocks[0]?.type === "paragraph" && plainText(blocks[0].children)).toBe("One line and the next.");
});

test("lists are bulleted or numbered, and an indented line carries on its item", () => {
  const [bullets, numbers] = parseMarkdown("- first\n  and more\n- second\n\n1. one\n2. two\n");
  expect(bullets).toMatchObject({ type: "list", ordered: false });
  expect(bullets?.type === "list" && bullets.items.map(plainText)).toEqual(["first and more", "second"]);
  expect(numbers).toMatchObject({ type: "list", ordered: true });
  expect(numbers?.type === "list" && numbers.items.map(plainText)).toEqual(["one", "two"]);
});

test("fenced code is kept as written, even when it looks like markdown or is never closed", () => {
  expect(parseMarkdown("```bash\nnpm ci\n# not a heading\n- not a list\n```\nafter")).toEqual([
    { type: "code", text: "npm ci\n# not a heading\n- not a list" },
    { type: "paragraph", children: [{ type: "text", text: "after" }] },
  ]);
  expect(parseMarkdown("```\nopen")).toEqual([{ type: "code", text: "open" }]);
});

test("a table has a head and rows, and a lone row of pipes is just text", () => {
  const [table] = parseMarkdown("| Folder | What |\n|---|---|\n| `content/` | Runes |\n| `src/` | Code |\nafter");
  expect(table?.type === "table" && table.head.map(plainText)).toEqual(["Folder", "What"]);
  expect(table?.type === "table" && table.rows.map((row) => row.map(plainText))).toEqual([
    ["content/", "Runes"],
    ["src/", "Code"],
  ]);
  expect(parseMarkdown("| not a table |").map((block) => block.type)).toEqual(["paragraph"]);
});

test("inline code, bold and links are read, and code inside bold or a link still counts", () => {
  expect(parseInline("Run `npm ci`, **then `build`**, and see [the `README`](https://example.org/a).")).toEqual([
    { type: "text", text: "Run " },
    { type: "code", text: "npm ci" },
    { type: "text", text: ", " },
    { type: "strong", children: [{ type: "text", text: "then " }, { type: "code", text: "build" }] },
    { type: "text", text: ", and see " },
    { type: "link", href: "https://example.org/a", external: true, children: [{ type: "text", text: "the " }, { type: "code", text: "README" }] },
    { type: "text", text: "." },
  ]);
});

test("links go to this site, to another guide page or to an https address, and nowhere else", () => {
  expect(linkTarget("/rune/fehu")).toEqual({ href: "/rune/fehu", external: false });
  expect(linkTarget("#run-it")).toEqual({ href: "#run-it", external: false });
  expect(linkTarget("architecture.md")).toEqual({ href: "/docs/architecture", external: false });
  expect(linkTarget("./rune-voices.md#the-budget-gate")).toEqual({ href: "/docs/rune-voices#the-budget-gate", external: false });
  expect(linkTarget("https://github.com/MenokoOG/kylver")).toEqual({ href: "https://github.com/MenokoOG/kylver", external: true });
  for (const bad of ["javascript:alert(1)", "http://example.org", "//example.org", "data:text/html,x", "../secret.md", ""]) {
    expect(linkTarget(bad), bad).toBeUndefined();
  }
});

test("a link that may not be followed is shown as its words, and HTML stays text", () => {
  expect(parseInline("[click me](javascript:alert(1))")[0]).toEqual({ type: "text", text: "click me" });
  expect(parseMarkdown("<script>alert(1)</script>")).toEqual([
    { type: "paragraph", children: [{ type: "text", text: "<script>alert(1)</script>" }] },
  ]);
});
