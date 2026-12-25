import { readFileSync } from "node:fs";
import { join } from "node:path";

import { type Block, parseMarkdown, plainText } from "@/domain/markdown/parse";

/** The guide's pages in reading order. Each is docs/guide/<slug>.md, and its title is the file's first heading. */
export const GUIDE = [
  { slug: "getting-started", summary: "Run Kylver on your own computer and run its checks." },
  { slug: "how-kylver-teaches", summary: "The stone, the five beats of a rune, carving, review and progress." },
  { slug: "content-and-sources", summary: "Labels, citations, the content check, and how to add a rune or a claim." },
  { slug: "architecture", summary: "What lives in each folder, and the decisions behind it." },
  { slug: "rune-voices", summary: "How a rune answers, and the budget gate that every AI call goes through." },
  { slug: "tutor", summary: "Ask a question and get an answer built from Kylver's own cited content." },
  { slug: "hosting", summary: "One web service on Render, its settings and the security headers." },
  { slug: "contributing", summary: "How to send a change, and what it has to pass." },
] as const;

export type GuideSlug = (typeof GUIDE)[number]["slug"];

export interface GuidePage {
  slug: GuideSlug;
  title: string;
  summary: string;
  blocks: Block[];
}

export const GUIDE_DIR = join(process.cwd(), "docs", "guide");
export const GUIDE_SOURCE = "https://github.com/MenokoOG/kylver/blob/main/docs/guide";

/** Reads one page from disk. Pages are prebuilt, so this runs during the build and never per visit. */
export function guidePage(slug: string, dir: string = GUIDE_DIR): GuidePage | undefined {
  const entry = GUIDE.find((page) => page.slug === slug);
  if (entry === undefined) return undefined;
  const blocks = parseMarkdown(readFileSync(join(dir, `${entry.slug}.md`), "utf8"));
  const heading = blocks.find((block) => block.type === "heading" && block.level === 1);
  if (heading?.type !== "heading") throw new Error(`docs/guide/${entry.slug}.md has no title`);
  return { ...entry, title: plainText(heading.children), blocks };
}

export function guidePages(dir: string = GUIDE_DIR): GuidePage[] {
  return GUIDE.flatMap(({ slug }) => guidePage(slug, dir) ?? []);
}
