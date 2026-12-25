/*
 * A small markdown reader for the guide in docs/guide. It knows headings, paragraphs, flat lists,
 * fenced code, tables, inline code, bold and links, and nothing else. Raw HTML is never read as
 * markup: it stays text, so a page can't carry a script.
 */

export type Inline =
  | { type: "text"; text: string }
  | { type: "code"; text: string }
  | { type: "strong"; children: Inline[] }
  | { type: "link"; href: string; external: boolean; children: Inline[] };

export type Block =
  | { type: "heading"; level: 1 | 2 | 3; id: string; children: Inline[] }
  | { type: "paragraph"; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "code"; text: string }
  | { type: "table"; head: Inline[][]; rows: Inline[][][] };

const HEADING = /^(#{1,3}) +(.+)$/;
const BULLET = /^- +(.+)$/;
const NUMBERED = /^\d+\. +(.+)$/;
const FENCE = /^```/;
const TABLE_ROW = /^\|.*\|$/;
const TABLE_RULE = /^\|[\s:|-]+\|$/;
const INLINE = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Where a link may go. Anything else, such as a javascript: address, is shown as plain text. */
export function linkTarget(href: string): { href: string; external: boolean } | undefined {
  if (/^https:\/\/[^\s]+$/.test(href)) return { href, external: true };
  if (/^(\/(?!\/)|#)/.test(href)) return { href, external: false };
  // A link to another guide file, as it reads on GitHub, becomes that page's address.
  const page = /^(?:\.\/)?([a-z0-9-]+)\.md(#[a-z0-9-]+)?$/.exec(href);
  if (page) return { href: `/docs/${page[1]}${page[2] ?? ""}`, external: false };
  return undefined;
}

export function parseInline(text: string): Inline[] {
  const parts: Inline[] = [];
  let from = 0;
  const plain = (to: number) => {
    if (to > from) parts.push({ type: "text", text: text.slice(from, to) });
  };
  for (const match of text.matchAll(INLINE)) {
    const [whole, code, strong, label, href] = match;
    plain(match.index);
    from = match.index + whole.length;
    if (code !== undefined) parts.push({ type: "code", text: code });
    else if (strong !== undefined) parts.push({ type: "strong", children: parseInline(strong) });
    else {
      const children = parseInline(label ?? "");
      const target = linkTarget(href ?? "");
      if (target) parts.push({ type: "link", ...target, children });
      else parts.push(...children);
    }
  }
  plain(text.length);
  return parts;
}

export function plainText(inline: readonly Inline[]): string {
  return inline.map((part) => ("children" in part ? plainText(part.children) : part.text)).join("");
}

function slug(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
}

const cells = (row: string) => row.slice(1, -1).split("|").map((cell) => parseInline(cell.trim()));

export function parseMarkdown(source: string): Block[] {
  const lines = source.replaceAll("\r\n", "\n").split("\n");
  const blocks: Block[] = [];
  const used = new Map<string, number>();
  const startsBlock = (line: string) => line.trim() === "" || HEADING.test(line) || BULLET.test(line) || NUMBERED.test(line) || FENCE.test(line) || TABLE_ROW.test(line);

  let at = 0;
  while (at < lines.length) {
    const line = lines[at] ?? "";
    const heading = HEADING.exec(line);
    if (line.trim() === "") {
      at += 1;
    } else if (FENCE.test(line)) {
      const body: string[] = [];
      at += 1;
      while (at < lines.length && !FENCE.test(lines[at] ?? "")) body.push(lines[at++] ?? "");
      at += 1;
      blocks.push({ type: "code", text: body.join("\n") });
    } else if (heading) {
      const children = parseInline((heading[2] ?? "").trim());
      const base = slug(plainText(children));
      const seen = used.get(base) ?? 0;
      used.set(base, seen + 1);
      blocks.push({ type: "heading", level: (heading[1] ?? "#").length as 1 | 2 | 3, id: seen === 0 ? base : `${base}-${seen + 1}`, children });
      at += 1;
    } else if (BULLET.test(line) || NUMBERED.test(line)) {
      const marker = BULLET.test(line) ? BULLET : NUMBERED;
      const items: string[] = [];
      for (;;) {
        const next = lines[at] ?? "";
        const item = marker.exec(next);
        if (item) items.push(item[1] ?? "");
        // An indented line carries on the item above it.
        else if (/^ {2,}\S/.test(next) && items.length > 0) items[items.length - 1] += ` ${next.trim()}`;
        else break;
        at += 1;
      }
      blocks.push({ type: "list", ordered: marker === NUMBERED, items: items.map(parseInline) });
    } else if (TABLE_ROW.test(line) && TABLE_RULE.test(lines[at + 1] ?? "")) {
      const rows: Inline[][][] = [];
      let row = at + 2;
      while (TABLE_ROW.test(lines[row] ?? "")) rows.push(cells(lines[row++] ?? ""));
      blocks.push({ type: "table", head: cells(line), rows });
      at = row;
    } else {
      const text = [line.trim()];
      at += 1;
      while (at < lines.length && !startsBlock(lines[at] ?? "")) text.push((lines[at++] ?? "").trim());
      blocks.push({ type: "paragraph", children: parseInline(text.join(" ")) });
    }
  }
  return blocks;
}
