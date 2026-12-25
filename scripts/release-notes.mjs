// Prints one version's section of CHANGELOG.md, for the release workflow.
// Usage: node scripts/release-notes.mjs 0.1.0
import { readFileSync } from "node:fs";

/** The lines between a version's heading and the next heading of the same level or the link list. */
export function notesFor(changelog, version) {
  const lines = changelog.split("\n");
  const start = lines.findIndex((line) => line.startsWith(`## [${version}]`));
  if (start === -1) return undefined;
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## [") || /^\[[^\]]+\]: /.test(line));
  return (end === -1 ? rest : rest.slice(0, end)).join("\n").trim();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const version = process.argv[2] ?? "";
  const notes = notesFor(readFileSync("CHANGELOG.md", "utf8"), version);
  if (notes === undefined || notes === "") {
    console.error(`CHANGELOG.md has no section for ${version || "an empty version"}.`);
    process.exit(1);
  }
  console.log(notes);
}
