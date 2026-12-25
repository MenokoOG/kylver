import { z } from "zod";

import "../zod-setup.ts";

import type { Claim } from "../content-schema.ts";
import { MAX_MESSAGE_LENGTH } from "../voice/request.ts";
import type { Passage } from "./corpus.ts";

/** A talk with the tutor ends sooner than one with a rune, since each message carries passages. */
export const MAX_TUTOR_MESSAGES = 10;
const MAX_REPLY_LENGTH = 8000;
const MAX_CITED = 16;

const passageId = z.string().regex(/^[a-z]+(:[a-z0-9-]+){1,3}$/).max(80);

const turnSchema = z.discriminatedUnion("role", [
  z.strictObject({ role: z.literal("learner"), text: z.string().min(1).max(MAX_MESSAGE_LENGTH) }),
  z.strictObject({ role: z.literal("tutor"), text: z.string().min(1).max(MAX_REPLY_LENGTH), cited: z.array(passageId).max(MAX_CITED) }),
]);

export type TutorTurn = z.infer<typeof turnSchema>;

/** Earlier turns come back from the browser, so they carry the server's signature. */
export const tutorRequestSchema = z.strictObject({
  turns: z.array(turnSchema).max(MAX_TUTOR_MESSAGES * 2),
  signature: z.string().regex(/^[0-9a-f]{64}$/).optional(),
  message: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH),
});

export function tutorTurnsAlternate(turns: readonly TutorTurn[]): boolean {
  return turns.length % 2 === 0 && turns.every((turn, index) => turn.role === (index % 2 === 0 ? "learner" : "tutor"));
}

/** A passage as the page shows it. */
export interface TutorSource {
  id: string;
  title: string;
  label: Claim["label"];
  text: string;
  cites: string;
  href: string;
  context?: string;
}

export function sourceOf({ id, title, label, text, cites, href, context }: Passage): TutorSource {
  return { id, title, label, text, cites, href, ...(context === undefined ? {} : { context }) };
}

/** One line of the reply stream. Text and citations name the block of the answer they belong to. */
export type TutorEvent =
  | { type: "sources"; sources: TutorSource[] }
  | { type: "resting" }
  | { type: "text"; block: number; text: string }
  | { type: "cite"; block: number; id: string }
  | { type: "done"; turns: TutorTurn[]; signature: string }
  | { type: "error"; message: string };

/** Said, with no model call, when no passage matches the question. */
export const NOTHING_FOUND =
  "I couldn't find anything in Kylver's content about that. Try asking about a rune, a god, the rune poems, the nine worlds or the vegvísir.";
