import type { VoiceEvent } from "@/domain/voice/request";

/** Reads the reply stream: one JSON event per line, which may arrive split across chunks. */
export async function readEvents(body: ReadableStream<Uint8Array>, onEvent: (event: VoiceEvent) => void): Promise<void> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = "";
  for (;;) {
    const { done, value } = await reader.read();
    rest += decoder.decode(value, { stream: !done });
    const lines = rest.split("\n");
    rest = lines.pop() ?? "";
    for (const line of lines) if (line !== "") onEvent(JSON.parse(line) as VoiceEvent);
    if (done) return;
  }
}
