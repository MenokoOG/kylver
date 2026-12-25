import { z } from "zod";

import "../zod-setup.ts";

import { runeIdSchema } from "../content-schema.ts";

/** Limits from the spec: a short message, a conversation that ends, and a small reply. */
export const MAX_MESSAGE_LENGTH = 500;
export const MAX_LEARNER_MESSAGES = 20;
export const MAX_OUTPUT_TOKENS = 1500;
const MAX_REPLY_LENGTH = 8000;

const turnSchema = z.discriminatedUnion("role", [
  z.strictObject({ role: z.literal("learner"), text: z.string().min(1).max(MAX_MESSAGE_LENGTH) }),
  z.strictObject({ role: z.literal("rune"), text: z.string().min(1).max(MAX_REPLY_LENGTH) }),
]);

export type Turn = z.infer<typeof turnSchema>;

/** Earlier turns come back from the browser, so they carry the server's signature. */
export const voiceRequestSchema = z.strictObject({
  runeId: runeIdSchema,
  turns: z.array(turnSchema).max(MAX_LEARNER_MESSAGES * 2),
  signature: z.string().regex(/^[0-9a-f]{64}$/).optional(),
  message: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
});

export type VoiceRequest = z.infer<typeof voiceRequestSchema>;

/** Earlier turns must be learner, rune, learner, rune, so a reply can't be slipped in out of place. */
export function turnsAlternate(turns: readonly Turn[]): boolean {
  return turns.length % 2 === 0 && turns.every((turn, index) => turn.role === (index % 2 === 0 ? "learner" : "rune"));
}

/** One line of the reply stream. */
export type VoiceEvent =
  | { type: "text"; text: string }
  | { type: "done"; turns: Turn[]; signature: string }
  | { type: "error"; message: string };
