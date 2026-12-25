export const dynamic = "force-dynamic";

/**
 * For the host's health check. It says the server is up and touches nothing else, so a check that
 * runs all day never spends a budget-store command.
 */
export function GET(): Response {
  return Response.json({ ok: true }, { headers: { "cache-control": "no-store" } });
}
