import { expect, test } from "vitest";

import { content } from "../content/index.ts";
import { report } from "./check-content.ts";

function run(checked: typeof content) {
  const lines: string[] = [];
  return { code: report(checked, (line) => lines.push(line)), output: lines.join("\n") };
}

test("good content exits 0 and says how many runes are written", () => {
  expect(run(content)).toEqual({ code: 0, output: "Content check passed: 17 of 24 runes written." });
});

test("bad content exits 1 and lists each problem", () => {
  const { code, output } = run({ ...content, stanzas: [] });

  expect(code).toBe(1);
  expect(output).toContain("failed with 17 problem(s)");
  expect(output).toContain("runes[laguz] has no poem stanza");
});
