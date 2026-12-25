/** Words too common to tell one passage from another. */
const STOP = new Set(
  "a an and are as at be by can did do does for from has have how i if in is it its me my no not of on or so tell that the their there they this to was were what when which who why with you your about".split(" "),
);

/** Different words for one thing a learner might ask about. */
const SAME: Readonly<Record<string, string>> = {
  mean: "meaning",
  stand: "meaning",
  pronounce: "sound",
  pronounced: "sound",
  pronunciation: "sound",
  say: "sound",
  realm: "world",
  verse: "stanza",
  deity: "god",
  goddess: "god",
  myth: "story",
  tale: "story",
  age: "dating",
  date: "dating",
  dated: "dating",
};

/** Lowercase with accents and old letters folded to plain ones, so "Seiðr" and "seidr" are one word. */
export function fold(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("ð", "d")
    .replaceAll("þ", "th")
    .replaceAll("æ", "ae")
    .replaceAll("ø", "o")
    .replaceAll("ǫ", "o")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function stem(word: string): string {
  const single = word.length > 3 && word.endsWith("s") && !/(ss|us|is)$/.test(word) ? word.slice(0, -1) : word;
  return SAME[single] ?? single;
}

/** The words of a text that are worth matching: folded, without stop words, plurals cut. A rune is a word. */
export function words(text: string): string[] {
  return (fold(text).match(/[a-z0-9]+|[\u16A0-\u16EA]/g) ?? []).filter((word) => !STOP.has(word)).map(stem);
}

function trigrams(word: string): Set<string> {
  const padded = ` ${word} `;
  const grams = new Set<string>();
  for (let at = 0; at + 3 <= padded.length; at += 1) grams.add(padded.slice(at, at + 3));
  return grams;
}

/** How alike two words are by their letter triples, from 0 to 1. */
export function likeness(a: string, b: string): number {
  const [left, right] = [trigrams(a), trigrams(b)];
  let shared = 0;
  for (const gram of left) if (right.has(gram)) shared += 1;
  return (2 * shared) / (left.size + right.size);
}

const CLOSE_ENOUGH = 0.5;
const SHORTEST_GUESSED = 4;

/** The known word nearest to a misspelled one, or nothing when none is close. Short words are never guessed at. */
export function nearest(word: string, known: Iterable<string>): string | undefined {
  if (word.length < SHORTEST_GUESSED) return undefined;
  let best: string | undefined;
  let score = 0;
  for (const candidate of known) {
    const alike = likeness(word, candidate);
    if (alike <= CLOSE_ENOUGH) continue;
    // Ties go to the earlier word in the alphabet, so the answer doesn't depend on the order given.
    if (alike > score || (alike === score && (best === undefined || candidate < best))) {
      best = candidate;
      score = alike;
    }
  }
  return best;
}
