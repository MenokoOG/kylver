import { tutorDeps } from "@/server/tutor/deps";
import { voiceStatus } from "@/server/voice/handle";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** The tutor shares the rune voices' key, cap and store, so it is available exactly when they are. */
export function GET(): Promise<Response> {
  return voiceStatus(tutorDeps());
}
