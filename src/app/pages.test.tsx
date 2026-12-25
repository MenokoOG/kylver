import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";

import { content } from "../../content";
import DocPage, { generateMetadata as docMetadata, generateStaticParams as docParams } from "./docs/[slug]/page";
import DocsPage from "./docs/page";
import GodPage, { generateMetadata as godMetadata, generateStaticParams as godParams } from "./gods/[id]/page";
import GodsPage from "./gods/page";
import LoreEntryPage, { generateMetadata as loreMetadata, generateStaticParams as loreParams } from "./lore/[id]/page";
import LorePage from "./lore/page";
import RealmsPage from "./realms/page";
import VegvisirPage from "./vegvisir/page";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));

const at = (id: string) => ({ params: Promise.resolve({ id }) });

test("the gods page lists every god under its group", () => {
  const html = renderToStaticMarkup(<GodsPage />);
  expect(html).toContain("<h2>Vanir</h2>");
  for (const god of content.gods) expect(html).toContain(`href="/gods/${god.id}"`);
});

test("a god page shows the summary with its label and sources, its runes and its lore", async () => {
  const html = renderToStaticMarkup(await GodPage(at("odinn")));
  expect(html).toContain("Chief god associated with rulership");
  expect(html).toContain("modern");
  expect(html).toContain("The Poetic Edda");
  expect(html).toContain("Hávamál; also references in Völuspá");
  expect(html).toContain('href="/rune/ansuz"');
  expect(html).toContain('href="/lore/odinn-rune-ordeal"');
  expect(html).toContain("not evidence from the age of the Elder");
});

test("a god with no runes or lore still has a page", async () => {
  const html = renderToStaticMarkup(await GodPage(at("skadhi")));
  expect(html).toContain("Skaði (Skadi)");
  expect(html).not.toContain("<h2>Runes</h2>");
  expect(html).not.toContain("<h2>Lore</h2>");
});

test("every god and lore entry has a prebuilt page and a title", async () => {
  expect(godParams()).toHaveLength(content.gods.length);
  expect(loreParams()).toHaveLength(content.lore.length);
  expect(await godMetadata(at("tyr"))).toEqual({ title: "Tyr · Kylver" });
  expect(await godMetadata(at("nobody"))).toEqual({ title: "nobody · Kylver" });
  expect(await loreMetadata(at("yggdrasil"))).toEqual({ title: "Yggdrasil · Kylver" });
  expect(await loreMetadata(at("nothing"))).toEqual({ title: "nothing · Kylver" });
});

test("the lore page lists every entry", () => {
  const html = renderToStaticMarkup(<LorePage />);
  for (const entry of content.lore) expect(html).toContain(`href="/lore/${entry.id}"`);
});

test("a lore page shows the note as written, with its gods and runes", async () => {
  const html = renderToStaticMarkup(await LoreEntryPage(at("tyr-oaths-and-tiwaz")));
  expect(html).toContain("keep it for 9 days");
  expect(html).toContain('href="/gods/tyr"');
  expect(html).toContain('href="/rune/tiwaz"');
});

test("an unknown god or lore entry is not found", async () => {
  await expect(GodPage(at("nobody"))).rejects.toThrow("not found");
  await expect(LoreEntryPage(at("nothing"))).rejects.toThrow("not found");
});

test("the nine worlds page shows all nine in order, each with labeled and cited claims, and says the list is disputed", () => {
  const html = renderToStaticMarkup(<RealmsPage />);
  const order = content.realms.map(({ name }) => html.indexOf(`<h2>${name}</h2>`));
  expect(content.realms).toHaveLength(9);
  expect(order.every((at) => at > 0)).toBe(true);
  expect(order).toEqual(order.toSorted((a, b) => a - b));
  expect(html).toContain("he called the ninth world uncertain");
  expect(html).toContain("disputed");
  expect(html).toContain("Gylfaginning, chapter IX, section 34");
  expect(html).toContain("Bellows spells it Asgarth.");
  expect(html).toContain("far later than the Elder Futhark");
  expect(html).toContain("The old texts give no map");
  expect(html).toContain("<h2>Yggdrasil, the tree</h2>");
});

test("the vegvísir page gives both years for Huld, says it is no rune, and marks its drawing as modern", () => {
  const html = renderToStaticMarkup(<VegvisirPage />);
  expect(html).toContain("ÍB 383 4to");
  expect(html).toContain("1860");
  expect(html).toContain("1847");
  expect(html).toContain("It is not a rune and not a bindrune");
  expect(html).toContain("not a tracing of the manuscript page");
  expect(html).toContain("Origins of the &quot;vegvísir&quot; symbol");
  expect(html.match(/rotate\(/g)).toHaveLength(8);
});

test("the lore page leads to the nine worlds and the vegvísir", () => {
  const html = renderToStaticMarkup(<LorePage />);
  expect(html).toContain('href="/realms"');
  expect(html).toContain('href="/vegvisir"');
});

test("the docs page lists every guide page, and each one is prebuilt with a title", async () => {
  const html = renderToStaticMarkup(<DocsPage />);
  const slugs = docParams().map(({ slug }) => slug);
  expect(slugs).toContain("getting-started");
  for (const slug of slugs) expect(html).toContain(`href="/docs/${slug}"`);
  expect(await docMetadata({ params: Promise.resolve({ slug: "hosting" }) })).toEqual({ title: "Hosting · Kylver docs" });
  expect(await docMetadata({ params: Promise.resolve({ slug: "nothing" }) })).toEqual({ title: "nothing · Kylver docs" });
});

test("a guide page shows its text, links on to its neighbors and names its source file", async () => {
  const first = renderToStaticMarkup(await DocPage({ params: Promise.resolve({ slug: "getting-started" }) }));
  expect(first).toContain('<h1 id="getting-started">Getting started</h1>');
  expect(first).toContain("npm run dev");
  expect(first).toContain('href="/docs"');
  expect(first).toContain("Next: How Kylver teaches");
  expect(first).not.toContain("Back:");
  expect(first).toContain("https://github.com/MenokoOG/kylver/blob/main/docs/guide/getting-started.md");

  const last = renderToStaticMarkup(await DocPage({ params: Promise.resolve({ slug: "contributing" }) }));
  expect(last).toContain("Back: Hosting");
  expect(last).not.toContain("Next:");
  await expect(DocPage({ params: Promise.resolve({ slug: "nothing" }) })).rejects.toThrow("not found");
});
