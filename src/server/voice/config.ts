import { randomBytes } from "node:crypto";

import { isVoiceModelId, type VoiceModelId } from "@/domain/voice/pricing";

import { type BudgetStore, MemoryBudgetStore } from "./budget";
import { UpstashBudgetStore } from "./upstash";

export interface VoiceConfig {
  model: VoiceModelId;
  /** The month's cap, in millionths of a dollar. */
  cap: number;
  visitorDailyLimit: number;
  signingKey: string;
  visitorHashKey: string;
  store: BudgetStore;
}

type Env = Readonly<Record<string, string | undefined>>;

const DEFAULT_MODEL = "claude-opus-5-6";
const DEFAULT_CAP_DOLLARS = 20;
const VISITOR_DAILY_LIMIT = 20;

/** One per process, so a local server keeps its count and its signatures between requests. */
const localStore = new MemoryBudgetStore();
const localKey = randomBytes(32).toString("hex");

/**
 * The voice's settings, or why it is resting. It fails closed: without a key, a known model, a cap
 * and a store that can hold the cap, there is no model call.
 */
export function voiceConfig(env: Env): VoiceConfig | { resting: string } {
  if (!env.ANTHROPIC_API_KEY) return { resting: "no API key" };
  const model = env.KYLVER_VOICE_MODEL ?? DEFAULT_MODEL;
  if (!isVoiceModelId(model)) return { resting: "unknown model" };
  const dollars = Number(env.KYLVER_VOICE_CAP_USD ?? DEFAULT_CAP_DOLLARS);
  if (!Number.isFinite(dollars) || dollars <= 0) return { resting: "bad cap" };

  const settings = { model, cap: Math.round(dollars * 1_000_000), visitorDailyLimit: VISITOR_DAILY_LIMIT };

  if (env.UPSTASH_REDIS_REST_URL && env.UPSTASH_REDIS_REST_TOKEN) {
    // Many instances share this store, so they must share the keys too. A key made at start would differ on each.
    if (!env.TRANSCRIPT_SIGNING_KEY || !env.VISITOR_HASH_KEY) return { resting: "no signing keys" };
    if (!/^https:\/\//.test(env.UPSTASH_REDIS_REST_URL)) return { resting: "budget store address isn't https" };
    return {
      ...settings,
      signingKey: env.TRANSCRIPT_SIGNING_KEY,
      visitorHashKey: env.VISITOR_HASH_KEY,
      store: new UpstashBudgetStore(env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN),
    };
  }

  const local = env.NODE_ENV !== "production" || env.KYLVER_VOICE_STORE === "memory";
  if (!local) return { resting: "no shared budget store" };
  return {
    ...settings,
    signingKey: env.TRANSCRIPT_SIGNING_KEY ?? localKey,
    visitorHashKey: env.VISITOR_HASH_KEY ?? localKey,
    store: localStore,
  };
}
