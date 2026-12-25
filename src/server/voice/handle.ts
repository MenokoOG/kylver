import type { Content } from "@/domain/content-schema";
import { personaPrompt } from "@/domain/voice/persona";
import { actualCost, worstCaseCost } from "@/domain/voice/pricing";
import {
  MAX_LEARNER_MESSAGES,
  MAX_OUTPUT_TOKENS,
  type Turn,
  turnsAlternate,
  type VoiceEvent,
  voiceRequestSchema,
} from "@/domain/voice/request";

import { storeFailure } from "./budget";
import type { VoiceConfig } from "./config";
import type { VoiceModel } from "./model";
import { signTurns, turnsAreSigned, visitorKey } from "./sign";

export interface VoiceDeps {
  config: VoiceConfig | { resting: string };
  model: () => VoiceModel;
  content: Content;
  now: () => Date;
  /** Told the kind of failure, never the learner's words. */
  report: (problem: string) => void;
}

/** A reply that runs this long is ended, so the budget settles and the learner isn't left waiting. */
const TIMEOUT_MS = 50_000;
const REFUSAL = "I can't help with that. Want to go back to the runes?";

const refuse = (status: number, error: string) => Response.json({ error }, { status });

/** Answers one learner message as a rune. Every path to the model goes through the budget first. */
export async function handleVoice(body: unknown, address: string, deps: VoiceDeps): Promise<Response> {
  const { config } = deps;
  if ("resting" in config) return refuse(503, "The runes are resting. The lessons still work.");

  const parsed = voiceRequestSchema.safeParse(body);
  if (!parsed.success) return refuse(400, "That message can't be read.");
  const { runeId, turns, signature, message } = parsed.data;
  if (turns.length > 0 && !(turnsAlternate(turns) && turnsAreSigned(config.signingKey, runeId, turns, signature))) {
    return refuse(400, "This conversation can't be continued. Start a new one.");
  }
  if (turns.length / 2 >= MAX_LEARNER_MESSAGES) return refuse(409, "This conversation has reached its end. Start a new one.");

  const day = deps.now().toISOString().slice(0, 10);
  const month = day.slice(0, 7);
  const { store } = config;
  const system = personaPrompt(deps.content, runeId);
  const reserved = worstCaseCost(config.model, [system, message, ...turns.map(({ text }) => text)], MAX_OUTPUT_TOKENS);
  try {
    if (!(await store.countVisitor(day, visitorKey(config.visitorHashKey, day, address), config.visitorDailyLimit))) {
      return refuse(429, "That's all the talking for today. Come back tomorrow.");
    }
    if (!(await store.reserve(month, reserved, config.cap))) {
      return refuse(503, "The runes are resting until next month. The lessons still work.");
    }
  } catch (error) {
    deps.report(`budget store unreachable: ${storeFailure(error)}`);
    return refuse(503, "The runes are resting. The lessons still work.");
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: VoiceEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      let reply = "";
      let cost = reserved;
      try {
        const result = await deps.model().reply(
          {
            model: config.model,
            system,
            messages: [
              ...turns.map(({ role, text }) => ({ role: role === "learner" ? ("user" as const) : ("assistant" as const), content: text })),
              { role: "user", content: message },
            ],
            maxTokens: MAX_OUTPUT_TOKENS,
            signal: AbortSignal.timeout(TIMEOUT_MS),
          },
          (text) => {
            reply += text;
            send({ type: "text", text });
          },
        );
        cost = actualCost(config.model, result.usage);
        if (result.refused && reply === "") {
          reply = REFUSAL;
          send({ type: "text", text: REFUSAL });
        }
        if (reply === "") {
          send({ type: "error", message: "The rune didn't answer. Try again." });
        } else {
          const next: Turn[] = [...turns, { role: "learner", text: message }, { role: "rune", text: reply }];
          send({ type: "done", turns: next, signature: signTurns(config.signingKey, runeId, next) });
        }
      } catch (error) {
        // Nothing arrived, so nothing was billed. Once text has arrived the real cost is unknown and the reservation stays.
        if (reply === "") cost = 0;
        deps.report(error instanceof Error ? error.name : "unknown error");
        send({ type: "error", message: reply === "" ? "The rune didn't answer. Try again." : "The rune was cut off. Try again." });
      }
      try {
        await store.settle(month, reserved, cost, crypto.randomUUID());
      } catch (error) {
        deps.report(`budget settle failed: ${storeFailure(error)}`);
      }
      controller.close();
    },
  });
  return new Response(stream, {
    headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff" },
  });
}

/** Whether the voice can answer right now. It never says how much has been spent. */
/** The reasons for resting already written to the log. They name a setting and never hold its value. */
const toldResting = new Set<string>();

export async function voiceStatus(deps: Pick<VoiceDeps, "config" | "now" | "report">): Promise<Response> {
  const { config } = deps;
  let available = false;
  // Said once per reason for as long as the server runs, so the log shows which setting keeps the AI off.
  if ("resting" in config && !toldResting.has(config.resting)) {
    toldResting.add(config.resting);
    deps.report(`resting: ${config.resting}`);
  }
  if (!("resting" in config)) {
    try {
      available = (await config.store.spent(deps.now().toISOString().slice(0, 7))) < config.cap;
    } catch (error) {
      deps.report(`budget store unreachable: ${storeFailure(error)}`);
    }
  }
  return Response.json({ available }, { headers: { "cache-control": "no-store" } });
}
