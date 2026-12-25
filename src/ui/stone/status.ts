/**
 * The line above the stone. It counts what the learner has carved and what is left, and only
 * mentions unwritten runes if the content is ever short of the full row.
 */
export function stoneStatus(carved: number, written: number, total: number): string {
  const left = written - carved;
  const parts = [`${carved} of ${total} carved.`];
  if (left > 0) parts.push(`${left} left to carve.`);
  if (written < total) parts.push(`${total - written} not written yet.`);
  return parts.join(" ");
}
