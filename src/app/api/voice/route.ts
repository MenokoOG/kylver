import { voiceDeps, visitorAddress } from "@/server/voice/deps";
import { handleVoice } from "@/server/voice/handle";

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
  return handleVoice(body, visitorAddress(request.headers), voiceDeps());
}
