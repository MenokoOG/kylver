import { createHmac, timingSafeEqual } from "node:crypto";

/** One turn as it is signed: who spoke and what was said. */
export interface SignedTurn {
  role: string;
  text: string;
}

/**
 * Signs a conversation so the browser can hold it without being able to forge a reply. `scope` is
 * the rune's id for a rune's talk and "tutor" for the tutor, so one can't be replayed as the other.
 */
export function signTurns(key: string, scope: string, turns: readonly SignedTurn[]): string {
  return createHmac("sha256", key).update(JSON.stringify([scope, turns.map(({ role, text }) => [role, text])])).digest("hex");
}

export function turnsAreSigned(key: string, scope: string, turns: readonly SignedTurn[], signature: string | undefined): boolean {
  if (signature === undefined) return false;
  const expected = Buffer.from(signTurns(key, scope, turns), "hex");
  const given = Buffer.from(signature, "hex");
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** A visitor's key for one day. The address itself is never stored, and the day in the hash rotates it. */
export function visitorKey(key: string, day: string, address: string): string {
  return createHmac("sha256", key).update(`${day}|${address}`).digest("hex");
}
