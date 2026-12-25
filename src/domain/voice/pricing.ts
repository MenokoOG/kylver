/**
 * Prices in dollars per million tokens, which is also millionths of a dollar per token.
 * From the Claude API reference bundled with Claude Code, dated 2026-12-10. Check them against
 * https://platform.claude.com/docs/en/about-claude/pricing before changing the model or going live.
 * Where the cache-read price wasn't confirmed, it is set to the full input price, which overcounts.
 */
const PRICES = {
  "claude-opus-5-6": { input: 4, cacheWrite: 5, cacheRead: 0.2, output: 20 },
  "claude-sonnet-5-6": { input: 2, cacheWrite: 2.5, cacheRead: 0.1, output: 10 },
  "claude-haiku-5-5": { input: 0.1, cacheWrite: 0.125, cacheRead: 0.1, output: 0.5 },
} as const;

export type VoiceModelId = keyof typeof PRICES;

export function isVoiceModelId(value: string): value is VoiceModelId {
  return Object.hasOwn(PRICES, value);
}

export interface Usage {
  inputTokens: number;
  cacheWriteTokens: number;
  cacheReadTokens: number;
  outputTokens: number;
}

/** Allowed on top of the text for message framing. */
const FRAMING_TOKENS = 200;

/**
 * The most one call can cost, in millionths of a dollar. A token is never shorter than one byte,
 * so the byte count is a ceiling on input tokens, priced as if all of it were written to the cache.
 */
export function worstCaseCost(model: VoiceModelId, inputText: readonly string[], maxOutputTokens: number): number {
  const bytes = inputText.reduce((sum, text) => sum + new TextEncoder().encode(text).length, 0);
  const price = PRICES[model];
  return Math.ceil((bytes + FRAMING_TOKENS) * price.cacheWrite + maxOutputTokens * price.output);
}

/** What a finished call cost, in millionths of a dollar. */
export function actualCost(model: VoiceModelId, usage: Usage): number {
  const price = PRICES[model];
  return Math.ceil(
    usage.inputTokens * price.input +
      usage.cacheWriteTokens * price.cacheWrite +
      usage.cacheReadTokens * price.cacheRead +
      usage.outputTokens * price.output,
  );
}
