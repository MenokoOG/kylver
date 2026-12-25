import Anthropic from "@anthropic-ai/sdk";

import type { VoiceModelId } from "@/domain/voice/pricing";

import type { VoiceReply } from "../voice/model";

/** A passage as it is sent to the model. `source` comes back on every citation of it. */
export interface TutorPassage {
  source: string;
  title: string;
  text: string;
}

export interface TutorCall {
  model: VoiceModelId;
  system: string;
  /** Earlier turns, as plain text. */
  history: { role: "user" | "assistant"; content: string }[];
  passages: TutorPassage[];
  question: string;
  maxTokens: number;
  signal: AbortSignal;
}

/** A piece of the answer as it arrives: some text, or a citation of one passage, for one block of the answer. */
export type TutorPiece =
  | { block: number; text: string }
  | { block: number; citation: { index: number; source: string } };

/** The one thing that costs money. Tests swap it for a fake. */
export interface TutorModel {
  reply(call: TutorCall, onPiece: (piece: TutorPiece) => void): Promise<VoiceReply>;
}

/**
 * Calls Claude with the passages as search results, so the answer comes back with citations that
 * point at the passages it used. One call, no tools and no fallback model, since a second model
 * would spend outside the reservation. Thinking counts toward the output limit, so effort is low.
 */
export function anthropicTutor(client: Pick<Anthropic, "messages"> = new Anthropic()): TutorModel {
  return {
    async reply({ model, system, history, passages, question, maxTokens, signal }, onPiece) {
      const results: Anthropic.SearchResultBlockParam[] = passages.map(({ source, title, text }) => ({
        type: "search_result",
        source,
        title,
        content: [{ type: "text", text }],
        citations: { enabled: true },
      }));
      const stream = client.messages.stream(
        {
          model,
          max_tokens: maxTokens,
          system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
          messages: [...history, { role: "user", content: [...results, { type: "text", text: question }] }],
          output_config: { effort: "low" },
        },
        { signal, maxRetries: 1 },
      );
      for await (const event of stream) {
        if (event.type !== "content_block_delta") continue;
        if (event.delta.type === "text_delta") onPiece({ block: event.index, text: event.delta.text });
        if (event.delta.type === "citations_delta" && event.delta.citation.type === "search_result_location") {
          const { search_result_index: index, source } = event.delta.citation;
          onPiece({ block: event.index, citation: { index, source } });
        }
      }
      const { usage, stop_reason } = await stream.finalMessage();
      return {
        refused: stop_reason === "refusal",
        usage: {
          inputTokens: usage.input_tokens,
          cacheWriteTokens: usage.cache_creation_input_tokens ?? 0,
          cacheReadTokens: usage.cache_read_input_tokens ?? 0,
          outputTokens: usage.output_tokens,
        },
      };
    },
  };
}
