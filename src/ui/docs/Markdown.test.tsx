import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";

import { parseMarkdown } from "@/domain/markdown/parse";

import { Markdown } from "./Markdown";

const html = (source: string) => renderToStaticMarkup(<Markdown blocks={parseMarkdown(source)} />);

test("headings, paragraphs, lists, code and tables become plain elements", () => {
  const page = html("# Title\n\n## Run it\n\nSome **bold** and `code`.\n\n- one\n- two\n\n1. first\n\n```bash\nnpm ci\n```\n\n| A | B |\n|---|---|\n| 1 | 2 |");
  expect(page).toContain('<h1 id="title">Title</h1>');
  expect(page).toContain('<h2 id="run-it">Run it</h2>');
  expect(page).toContain("<p>Some <strong>bold</strong> and <code>code</code>.</p>");
  expect(page).toContain("<ul><li>one</li><li>two</li></ul>");
  expect(page).toContain("<ol><li>first</li></ol>");
  expect(page).toContain("<pre><code>npm ci</code></pre>");
  expect(page).toContain('<th scope="col">A</th>');
  expect(page).toContain("<td>2</td>");
});

test("a link inside the site stays inside, and an outside link is marked", () => {
  const page = html("See [the guide](architecture.md), [fehu](/rune/fehu) and [the source](https://github.com/MenokoOG/kylver).");
  expect(page).toContain('<a href="/docs/architecture">the guide</a>');
  expect(page).toContain('<a href="/rune/fehu">fehu</a>');
  expect(page).toContain('<a href="https://github.com/MenokoOG/kylver" rel="noopener">the source</a>');
});

test("markup in a page is shown as text and never runs", () => {
  const page = html('<img src=x onerror="alert(1)">\n\n[x](javascript:alert(1))\n\n```\n<script>alert(1)</script>\n```');
  expect(page).not.toContain("<img");
  expect(page).not.toContain("<script");
  expect(page).not.toContain("javascript:");
  expect(page).toContain("&lt;script&gt;");
});
