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

/**
 * The visitor's address as the host reports it. Used only inside a daily hash, for the daily limit.
 * A visitor can write their own forwarding headers, so name the one header the host sets itself in
 * KYLVER_CLIENT_IP_HEADER. Without that, the first address in x-forwarded-for is used. The daily
 * limit is only as good as this header. The monthly cap doesn't depend on it.
 */
export function visitorAddress(headers: Headers, trusted: string | undefined = process.env.KYLVER_CLIENT_IP_HEADER): string {
  const named = trusted ? headers.get(trusted)?.trim() : undefined;
  return named || headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}
