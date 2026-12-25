# 0004: Rune voices run behind a budget gate
Date: 2026-12-24 · Status: Accepted

## Context
Each rune can answer a learner in its own voice. That is the one part of Kylver that costs money per use, and anyone on the internet can reach it. The app is a hobby project with a fixed monthly budget, and it promises that every claim is cited and labeled.

## Decision
We will play each rune with one Claude Messages API call per learner message, from our own server code.

- The rune's instructions are built from its checked content only: sound, name, meaning, poem stanza, legends, linked gods and study notes, each with its label. Learner text never enters them.
- Before a call, the server reserves the call's worst-case cost against a monthly cap. The input ceiling is the byte length of everything sent, priced as a cache write, plus the output limit. If the reservation would pass the cap, there is no call. After the call the reservation is swapped for the real cost.
- It fails closed. No API key, an unknown model, a bad cap, or a store that can't hold the cap across servers all mean the voices rest. The lessons don't depend on them.
- The browser holds the conversation. The server signs it, so an earlier rune turn can't be forged.
- A visitor is counted by a keyed hash of their address that changes every day. The address and the chat text are never stored or logged.
- The reply is plain text. There is no fallback model, because a second model would spend outside the reservation.

## Alternatives considered
- Claude Managed Agents. Anthropic would run the loop, but it keeps session history on its side and bills session time, and the budget gate has to sit in front of every call.
- A true sub-agent per rune, with tools and its own loop. A rune answering from a page of notes doesn't need tools. One call per message is cheaper, and its cost has a ceiling we can compute.
- Counting input with the token-counting endpoint. It is exact, but it adds a network call that can fail. The byte ceiling needs no call and can't undercount.

## Consequences
The cap holds as long as the price table is right, so the table carries the date it was checked. The byte ceiling over-reserves, which means the voices rest a little before the cap is truly reached. A local server counts spend in memory. A public host counts it in Upstash Redis, where each step is one atomic script and a settle carries an id so a retry can't count twice. A retried reservation can count twice, which errs toward resting early. Evals for invented facts, divination and prompt injection are still owed, and each run costs money.

## Related
Spec, Tutor and Budget gate sections. The tutor that proposes next steps will reuse this gate.
