# 0005: Host on Render
Date: 2026-12-24 · Status: Accepted

## Context
Kylver needs a host that serves the prebuilt lessons and runs the two voice routes. The owner first chose Netlify, then moved to Render, where he already has an account.

## Decision
We will run Kylver as one Render web service: a Node server started with `next start`, described in `render.yaml`. Spend is still counted in Upstash Redis.

## Alternatives considered
- Netlify. It runs each route as a function, with a 60-second limit on a streamed reply. The owner chose to leave it.
- Counting spend in the server's memory, now that there is one server. A free Render service stops after 15 idle minutes and can restart at any time, and each restart would zero the month's total.
- Render Key Value for the count. The free instance loses its data on every restart.

## Consequences
On the free plan the whole site sleeps after 15 minutes without a visit, and the next visitor waits about a minute. That includes the lessons, which need no server at all. A paid instance removes the wait. Render's docs don't name the header that carries the visitor's address, so the daily limit per visitor rests on a setting that has to be checked on the first deploy. The monthly cap doesn't depend on it.

## Related
ADR 0004. Spec amendment 2.
