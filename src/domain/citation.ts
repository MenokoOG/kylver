import type { Claim, Source } from "./content-schema.ts";

/** Citations written out for a reader: author, title, year, then the section or pages. */
export function formatCitations(citations: Claim["citations"], sources: readonly Source[]): string {
  return citations
    .map(({ sourceId, pages, section }) => {
      const source = sources.find(({ id }) => id === sourceId);
      return `${source?.author ?? sourceId}, ${source?.title ?? ""} (${source?.year ?? "?"})${section === undefined ? "" : `, ${section}`}${pages === undefined ? "" : `, p. ${pages}`}`;
    })
    .join("; ");
}
