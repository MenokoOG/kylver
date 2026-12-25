import type { Content } from "@/domain/content-schema";
import { buildCorpus } from "@/domain/tutor/corpus";
import { passageSource, passageTitle, TUTOR_PROMPT } from "@/domain/tutor/prompt";
import { MAX_TUTOR_MESSAGES, NOTHING_FOUND, sourceOf, type TutorEvent, tutorRequestSchema, type TutorTurn, tutorTurnsAlternate } from "@/domain/tutor/request";
import { buildIndex, type Index, retrieve } from "@/domain/tutor/retrieve";
import { actualCost, worstCaseCost } from "@/domain/voice/pricing";
import { MAX_OUTPUT_TOKENS } from "@/domain/voice/request";

import { storeFailure } from "../voice/budget";
import type { VoiceConfig } from "../voice/config";
import { type SignedTurn, signTurns, turnsAreSigned, visitorKey } from "../voice/sign";
import type { TutorModel } from "./model";

export interface TutorDeps {
  /** The same settings, cap and store as the rune voices. */
  config: VoiceConfig | { resting: string };
  model: () => TutorModel;
  content: Content;
  now: () => Date;
  /** Told the kind of failure, never the learner's words. */
  report: (problem: string) => void;
}

const SCOPE = "tutor";
const TIMEOUT_MS = 50_000;
const REFUSAL = "I can't help with that. Want to go back to the runes?";
const NO_ANSWER = "The tutor didn't answer. Try again.";
/**
 * Tokens allowed on top of the text: message framing, what the citations feature adds to the
 * prompt, and the wrapping of each passage. The API docs give no figure for the second, so this is
 * a guess on the high side. The settle step replaces it with the real cost after every call.
 */
const FRAMING_TOKENS = 2000;
const FRAMING_PER_PASSAGE = 60;

const refuse = (status: number, error: string) => Response.json({ error }, { status });

/** The index is built from the content once and kept, since the content can't change while the server runs. */
const indexes = new WeakMap<Content, Index>();
function indexOf(content: Content): Index {
  const known = indexes.get(content);
  if (known) return known;
  const built = buildIndex(buildCorpus(content));
  indexes.set(content, built);
  return built;
}

/** A tutor turn is signed with its citations, so the list of what it cited can't be changed either. */
const signable = (turns: readonly TutorTurn[]): SignedTurn[] =>
  turns.map((turn) => ({ role: turn.role, text: turn.role === "tutor" ? JSON.stringify([turn.text, turn.cited]) : turn.text }));

function stream(run: (send: (event: TutorEvent) => void) => Promise<void>): Response {
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      await run((event) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`)));
      controller.close();
    },
  });
  return new Response(body, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });
}

/**
 * Answers one question from Kylver's own content. The passages are found first, by plain code.
 * The model is called once, behind the budget, and may cite only the passages it was given.
 */
export async function handleTutor(body: unknown, address: string, deps: TutorDeps): Promise<Response> {
  const parsed = tutorRequestSchema.safeParse(body);
  if (!parsed.success) return refuse(400, "That message can't be read.");
  const { turns, signature, message } = parsed.data;
  const { config } = deps;
  const index = indexOf(deps.content);

  // With no model to call, the passages are the answer. Earlier turns can't be checked without a key, so they are ignored.
  if ("resting" in config) {
    const sources = retrieve(index, message).map(({ passage }) => sourceOf(passage));
    return stream((send) => {
      send({ type: "sources", sources });
      send({ type: "resting" });
      return Promise.resolve();
    });
  }

  if (turns.length > 0 && !(tutorTurnsAlternate(turns) && turnsAreSigned(config.signingKey, SCOPE, signable(turns), signature))) {
    return refuse(400, "This conversation can't be continued. Start a new one.");
  }
  if (turns.length / 2 >= MAX_TUTOR_MESSAGES) return refuse(409, "This conversation has reached its end. Start a new one.");

  const earlier = turns.findLast((turn) => turn.role === "learner")?.text;
  const passages = retrieve(index, message, earlier).map(({ passage }) => passage);
  const sent = passages.map((passage) => ({ source: passageSource(passage.id), title: passageTitle(passage), text: passage.text }));
  const history = turns.map(({ role, text }) => ({ role: role === "learner" ? ("user" as const) : ("assistant" as const), content: text }));

  const day = deps.now().toISOString().slice(0, 10);
  const month = day.slice(0, 7);
  const { store } = config;
  const reserved = worstCaseCost(
    config.model,
    [TUTOR_PROMPT, message, ...history.map(({ content }) => content), ...sent.flatMap(({ source, title, text }) => [source, title, text])],
    MAX_OUTPUT_TOKENS,
    FRAMING_TOKENS + FRAMING_PER_PASSAGE * sent.length,
  );
  const finish = (text: string, cited: string[]) => {
    const next: TutorTurn[] = [...turns, { role: "learner", text: message }, { role: "tutor", text, cited }];
    return { type: "done" as const, turns: next, signature: signTurns(config.signingKey, SCOPE, signable(next)) };
  };

  try {
    if (!(await store.countVisitor(day, visitorKey(config.visitorHashKey, day, address), config.visitorDailyLimit))) {
      return refuse(429, "That's all the questions for today. Come back tomorrow.");
    }
    // Nothing matched, so there is nothing to answer from and no reason to pay for a call.
    if (passages.length === 0) {
      return stream((send) => {
        send({ type: "sources", sources: [] });
        send({ type: "text", block: 0, text: NOTHING_FOUND });
        send(finish(NOTHING_FOUND, []));
        return Promise.resolve();
      });
    }
    if (!(await store.reserve(month, reserved, config.cap))) {
      return refuse(503, "The tutor is resting until next month. The lessons still work.");
    }
  } catch (error) {
    deps.report(`budget store unreachable: ${storeFailure(error)}`);
    return refuse(503, "The tutor is resting. The lessons still work.");
  }

  return stream(async (send) => {
    send({ type: "sources", sources: passages.map(sourceOf) });
    let reply = "";
    const cited: string[] = [];
    let cost = reserved;
    try {
      const result = await deps.model().reply(
        { model: config.model, system: TUTOR_PROMPT, history, passages: sent, question: message, maxTokens: MAX_OUTPUT_TOKENS, signal: AbortSignal.timeout(TIMEOUT_MS) },
        (piece) => {
          if ("text" in piece) {
            reply += piece.text;
            send({ type: "text", block: piece.block, text: piece.text });
            return;
          }
          // A citation counts only if it points at a passage sent with this very request.
          const passage = passages[piece.citation.index];
          if (passage === undefined || passageSource(passage.id) !== piece.citation.source) {
            deps.report("citation to a passage that was not sent, dropped");
            return;
          }
          if (!cited.includes(passage.id)) cited.push(passage.id);
          send({ type: "cite", block: piece.block, id: passage.id });
        },
      );
      cost = actualCost(config.model, result.usage);
      if (result.refused && reply === "") {
        reply = REFUSAL;
        send({ type: "text", block: 0, text: REFUSAL });
      }
      if (reply === "") send({ type: "error", message: NO_ANSWER });
      else send(finish(reply, cited));
    } catch (error) {
      // Nothing arrived, so nothing was billed. Once text has arrived the real cost is unknown and the reservation stays.
      if (reply === "") cost = 0;
      deps.report(error instanceof Error ? error.name : "unknown error");
      send({ type: "error", message: reply === "" ? NO_ANSWER : "The tutor was cut off. Try again." });
    }
    try {
      await store.settle(month, reserved, cost, crypto.randomUUID());
    } catch (error) {
      deps.report(`budget settle failed: ${storeFailure(error)}`);
    }
  });
}
