# Hosting

Kylver runs as one web service on Render. The live site is https://kylver-c5l5.onrender.com. Any host that runs a Node server works the same way.

[ADR 0005](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0005-host-on-render.md) records the choice.

## What the host has to do

Install, build and start. That is all.

```bash
npm ci --include=dev && npm run build
npm run start
```

The build runs the content check first, so content with a missing citation never ships. `npm run start` is `next start`, a Node server that serves the prebuilt pages and the API routes.

## The blueprint

`render.yaml` describes the service, so Render can create it from the repo.

| Setting | Value | Why |
|---|---|---|
| Instance | Always on, 0.5 CPU and 512 MB | A free instance sleeps after 15 idle minutes, lessons included. |
| Health check | `/api/health` | It answers 200 and calls nothing, so checking it all day costs nothing. |
| Auto deploy | Off | A deploy is a release, and it is started by hand. |
| `TRANSCRIPT_SIGNING_KEY`, `VISITOR_HASH_KEY` | Made by Render | Two random keys, made once and kept. |
| `KYLVER_VOICE_CAP_USD` | 20 | The monthly cap on AI spend. |

Creating the service asks for no secrets. Secrets never live in `render.yaml`.

## The rune voices on a public host

The rune voices and the tutor's AI rest until you add three values on the service's Environment page: `ANTHROPIC_API_KEY`, `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Set `KYLVER_CLIENT_IP_HEADER` too, to the header your host sets with the visitor's address. [Rune voices and the budget gate](rune-voices.md) explains each one.

Spend is counted in Upstash Redis even with one server, because an instance can restart at any time and a count held in memory would go back to zero.

## Security headers

Every response carries these, set in `next.config.ts` from `src/server/security-headers.ts`.

| Header | Value |
|---|---|
| `Content-Security-Policy` | Scripts, styles, images, fonts and requests from this site only. No plugins, no framing. |
| `Strict-Transport-Security` | Two years, with subdomains. |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Cross-Origin-Opener-Policy` | `same-origin` |
| `Permissions-Policy` | Camera, microphone, location, payment and USB all off. |

The policy allows inline scripts and styles. Pages are built ahead of time, and Next.js writes its start-up data into inline scripts. A per-request nonce would mean rendering every page on the server. It does not allow `eval`.

That has one consequence for new code. Nothing may load from another host, and nothing may use `eval`. A browser test, `tests/headers.spec.ts`, opens the screens and fails on any policy violation.

## After a deploy

Check these by hand or with `curl`.

- The home page, a rune page and `/docs` answer 200.
- `/api/health` answers 200.
- `/api/voice/status` and `/api/tutor/status` say `{"available":false}` while the voices and the tutor's AI rest.
- The response headers include the content security policy.
- The browser console shows no errors.
