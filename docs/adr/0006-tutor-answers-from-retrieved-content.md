# 0006: The tutor answers from retrieved content
Date: 2026-12-24 · Status: Accepted

## Context
Learners ask questions that cross runes, gods and sources, and a rune's voice only knows its own notes. Kylver's rule is that every historical claim carries a citation and that later sources are never shown as Elder Futhark evidence. An AI answering from memory would break both. The owner asked for a retrieval tutor in place of a multi-agent swarm.

## Decision
We will answer a question in two steps. Plain code in `src/domain/tutor` finds the matching claims in Kylver's own checked content, by word match with spelling forgiveness. One Claude API call then answers from those claims, passed as search results with citations on. The server keeps a citation only when it points at a claim sent with that request, and the page builds its source list from the server's claims. The call goes through the budget gate of ADR 0004, under the same monthly cap and daily limit.

## Alternatives considered
- Embeddings and a vector store. The content is about 160 short claims. Word match finds them, runs in process, costs nothing and gives the same result every time. An embeddings service would add a vendor, a key and a cost.
- A multi-agent swarm. The owner turned it down. One call is easier to cap and to test.
- Asking the model to write its sources as text or as JSON. Text can be invented. Structured output can't be combined with citations in the API.
- Putting all the content in every prompt. It would fit, but each call would cost more and the model could cite anything.
- A fallback model for refusals. It would spend outside the reservation.

## Consequences
A learner can check every sourced sentence against the claim under it. The tutor can only speak about what the content holds, and it says so when it holds nothing. Word match misses a question that shares no words with the content. The model can still misread a claim it cites, and no eval against the real model has run yet. The reservation allows for the citations overhead by a guess, since the API docs give no figure. While the AI rests, the page still shows the matching claims, so the search is useful with no spend.

## Related
ADR 0004. Spec amendment 3.
