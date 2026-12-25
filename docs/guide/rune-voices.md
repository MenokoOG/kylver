# Rune voices and the budget gate

Each rune has a talk page. Ask it about its sound, its shape or what the sources say, and it answers in its own voice. An AI plays the rune. This is the one part of Kylver that costs money per use, and anyone on the internet can reach it, so every call goes through a gate first.

[ADR 0004](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0004-rune-voices-behind-a-budget-gate.md) records the decision. [The tutor](tutor.md) goes through the same gate and spends from the same cap.

## What a rune knows

One Claude API call answers one learner message. The rune's instructions are built in `src/domain/voice/persona.ts` from checked content only:

- its shape, sound, name and meaning;
- its poem stanza, with the claim that dates the poem;
- its legends, its linked gods and its study notes.

Each note carries its label. The rune is told to stay inside the notes, to say when a reading is modern, and to turn down fortune-telling. The learner's words never enter the instructions, so they are the same for every visitor.

## The budget gate

Before a call, the server reserves the call's worst-case cost against a monthly cap. After the call, it swaps the reservation for what the call really cost.

1. **Count the visitor.** A visitor gets 20 messages a day, across the rune voices and the tutor.
2. **Reserve.** The worst case is the byte length of everything sent, priced as a cache write, plus the full output limit. A token is never shorter than one byte, so this can't undercount. If the reservation would pass the cap, there is no call.
3. **Call.** One call to one model. There is no fallback model, because a second model would spend outside the reservation.
4. **Settle.** The reservation is replaced with the real cost from the API's usage numbers.

The cap is $20 a month unless `KYLVER_VOICE_CAP_USD` says otherwise. Past the cap the voices rest until the next month. The byte ceiling reserves more than a call really costs, so the voices rest a little before the cap is truly reached.

The code is in `src/server/voice/`. The price table is `src/domain/voice/pricing.ts`, and it carries the date it was checked. The cap is only as good as that table.

## It fails closed

The voices rest, and no call is made, when any of these is true:

- there is no API key;
- the model name is unknown;
- the cap is missing or bad;
- a production build has no shared budget store;
- the budget store can't be reached.

A talk page always writes out the rune's own words from the lesson, with sources. With the voice on, they sit above the talk. While a voice rests, they are the whole page, and nothing is sent anywhere.

## The limits on a talk

- A message is 500 characters at most.
- A talk ends at 20 learner messages.
- A reply is capped at 1,500 output tokens, and a reply that runs past 50 seconds is ended so the budget settles.

## The conversation is signed

The browser holds the conversation. Kylver stores no chat text. To stop a visitor from forging an earlier rune turn, the server signs the turns with a key, and a talk continues only when the signature matches. That is `src/server/voice/sign.ts`.

## Counting visitors without keeping addresses

A visitor is counted by a keyed hash of their address and the day. The address itself is never stored or logged, and the hash changes every day. On a public host, set `KYLVER_CLIENT_IP_HEADER` to the header the host itself sets with the visitor's address. The daily limit is only as good as that header. The monthly cap doesn't depend on it.

## Where spend is counted

| Where | How |
|---|---|
| A local server | In the server's memory. It holds for one server and forgets on restart. |
| A public host | In Upstash Redis over its REST API. Reserving, settling and counting each run as one atomic script, so two requests can't both squeeze under the cap. |

A production build without a shared store keeps the voices resting. `KYLVER_VOICE_STORE=memory` overrides that, and it is only for a single server you run yourself.

## Turn the voices on

Copy `.env.example` to `.env.local` and fill in what you need.

| Setting | What it does |
|---|---|
| `ANTHROPIC_API_KEY` | Required. Without it the voices rest. |
| `KYLVER_VOICE_CAP_USD` | The monthly cap in dollars. Default 20. |
| `KYLVER_VOICE_MODEL` | `claude-opus-5-6` by default. `claude-sonnet-5-6` and `claude-haiku-5-5` are the other choices. |
| `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` | The shared store, for a public host. Use the standard token, since the read-only one can't count. |
| `TRANSCRIPT_SIGNING_KEY` and `VISITOR_HASH_KEY` | Two long random strings. Required with the shared store. A local server makes its own at start. |
| `KYLVER_CLIENT_IP_HEADER` | On a public host, the header that carries the visitor's address. |
| `KYLVER_VOICE_STORE` | `memory` lets a production build count in one server's memory. |

On a local server, the API key alone is enough. Then `npm run dev` and open a rune's talk page.

## Privacy

Messages go to Anthropic, the AI provider. Kylver doesn't store them. The talk page says so, and it tells learners not to share personal details.

## What is still owed

Evals for invented facts, divination and prompt injection aren't written yet. Each run costs money, so they wait on the owner's say.
