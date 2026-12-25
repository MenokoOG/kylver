import { content } from "../../../content";
import { voiceConfig } from "./config";
import type { VoiceDeps } from "./handle";
import { anthropicModel } from "./model";

/** The real parts, read from the environment on each request. */
export function voiceDeps(): VoiceDeps {
  return {
    config: voiceConfig(process.env),
    model: () => anthropicModel(),
    content,
    now: () => new Date(),
    report: (problem) => console.error(`voice: ${problem}`),
  };
}

/** The visitor's address as the host reports it. Used only inside a daily hash. */
export function visitorAddress(headers: Headers): string {
  return headers.get("x-nf-client-connection-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
}
