import { voiceDeps } from "@/server/voice/deps";
import { voiceStatus } from "@/server/voice/handle";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export function GET(): Promise<Response> {
  return voiceStatus(voiceDeps());
}
