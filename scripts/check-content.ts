import { content } from "../content/index.ts";
import { checkContent } from "../src/domain/content-check.ts";
import { RUNE_IDS, type Content } from "../src/domain/content-schema.ts";

/** Prints the result and returns the exit code. */
export function report(checked: Content, print: (line: string) => void): number {
  const problems = checkContent(checked);
  if (problems.length > 0) {
    print(`Content check failed with ${problems.length} problem(s):`);
    problems.forEach((problem) => print(`  ${problem}`));
    return 1;
  }
  print(`Content check passed: ${checked.runes.length} of ${RUNE_IDS.length} runes written.`);
  return 0;
}

if (import.meta.main) process.exitCode = report(content, console.log);
