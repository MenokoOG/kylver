import { createHmac, timingSafeEqual } from "node:crypto";

import type { RuneId } from "@/domain/content-schema";
import type { Turn } from "@/domain/voice/request";

/** Signs a conversation so the browser can hold it without being able to forge a rune's turn. */
export function signTurns(key: string, runeId: RuneId, turns: readonly Turn[]): string {
  return createHmac("sha256", key).update(JSON.stringify([runeId, turns.map(({ role, text }) => [role, text])])).digest("hex");
}

export function turnsAreSigned(key: string, runeId: RuneId, turns: readonly Turn[], signature: string | undefined): boolean {
  if (signature === undefined) return false;
  const expected = Buffer.from(signTurns(key, runeId, turns), "hex");
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** A visitor's key for one day. The address itself is never stored, and the day in the hash rotates it. */
export function visitorKey(key: string, day: string, address: string): string {
  return createHmac("sha256", key).update(`${day}|${address}`).digest("hex");
}
