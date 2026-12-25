import Anthropic from "@anthropic-ai/sdk";

import type { Usage, VoiceModelId } from "@/domain/voice/pricing";

export interface VoiceCall {
  model: VoiceModelId;
  system: string;
  messages: { role: "user" | "assistant"; content: string }[];
  maxTokens: number;
  signal: AbortSignal;
}

export interface VoiceReply {
  usage: Usage;
  refused: boolean;
}

/** The one thing that costs money. Tests swap it for a fake. */
export interface VoiceModel {
  reply(call: VoiceCall, onText: (text: string) => void): Promise<VoiceReply>;
}

/**
 * Calls Claude and passes text on as it arrives. There is no fallback model, since a second model
 * would spend outside the reservation. Thinking counts toward the output limit, so effort is low.
 */
export function anthropicModel(client: Pick<Anthropic, "messages"> = new Anthropic()): VoiceModel {
  return {
    async reply({ model, system, messages, maxTokens, signal }, onText) {
      const stream = client.messages.stream(
        {
          model,
          max_tokens: maxTokens,
          system: [{ type: "text", text: system, cache_control: { type: "ephemeral" } }],
          messages,
          output_config: { effort: "low" },
        },
        { signal, maxRetries: 1 },
      );
      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") onText(event.delta.text);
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
