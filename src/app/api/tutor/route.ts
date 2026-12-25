import { tutorDeps } from "@/server/tutor/deps";
import { handleTutor } from "@/server/tutor/handle";
import { visitorAddress } from "@/server/voice/deps";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 200_000;

export async function POST(request: Request): Promise<Response> {
  const text = await request.text();
  let body: unknown = null;
  if (text.length <= MAX_BODY_BYTES) {
    try {
      body = JSON.parse(text);
    } catch {
      body = null;
    }
  }
  return handleTutor(body, visitorAddress(request.headers), tutorDeps());
}
