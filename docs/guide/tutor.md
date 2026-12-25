# The tutor

The tutor is a page where you ask a question in your own words. Kylver finds the passages of its own checked content that match, and an AI answers from those passages and nothing else. Every answer lists the passages it used, each with its label and its source.

[ADR 0006](https://github.com/MenokoOG/kylver/blob/main/docs/adr/0006-tutor-answers-from-retrieved-content.md) records the decision.

## What the tutor can read

Every claim in `content/` becomes one passage. `src/domain/tutor/corpus.ts` builds them:

- each rune's sound and place in the row, its meaning, and its other shapes;
- each poem stanza, and the claim that dates the poem;
- the legends, the inscription, the gods and the runes linked to them, the lore notes, the nine worlds and the articles.

A passage keeps the claim's text as written, its label and its citations. Nothing else can reach the AI. There is no web search and no outside data.

Later sources carry a note wherever they go. A poem stanza always travels with the claim that dates its poem, and its title says the rune poems are much later than the Elder Futhark. The worlds and the articles say their sources are far later. The gods and the lore notes say they are modern study notes.

## How a question finds its passages

The search is plain code in `src/domain/tutor/`. It runs in the server's own process, calls no service and costs nothing.

1. **Fold the words.** Accents and old letters become plain ones, so "seiðr" and "seidr" match. Common words are dropped and plurals are cut.
2. **Forgive spelling.** A word the content doesn't have is swapped for the nearest one it does have, by shared letter triples. "Ansus" finds Ansuz.
3. **Score.** Each passage is scored with BM25, a standard ranking formula that favors rare words. Words in a title or a name count for more.
4. **Favor what is named.** When the question names a rune, a god or a world, that entry's passages move up.
5. **Remember the last question.** The learner's message before this one counts at half weight, so "and its sound?" still finds the rune.
6. **Pick.** The best eight passages are kept, no more than four from one entry, and none that scores far below the best. The top entries bring one linked passage each, such as the god tied to a rune.

A question that matches nothing gets a fixed line that says so. No AI is called for it.

## How the answer is held to the passages

The passages go to the Claude API as search results with citations turned on. The answer comes back in pieces, and each piece names the passages it rests on.

- The server keeps a citation only when it points at a passage sent with that very request. Anything else is dropped and logged.
- The page lists sources from the server's own passages. The AI never writes a source name or a link that the page shows as a source.
- An answer that cites nothing is marked as unsourced under the answer.
- The answer is shown as plain text, never as markup.

The instructions are in `src/domain/tutor/prompt.ts`. They tell the AI to answer only from the passages, to say when Kylver's content doesn't cover a question, to keep modern readings marked as modern, and to turn down fortune-telling. The learner's words never enter the instructions.

This narrows what the AI can get wrong. It doesn't make it impossible. The AI can still misread a passage, so the page tells learners to check the passages.

## The same budget gate

The tutor spends from the same monthly cap as the rune voices, through the same gate. [Rune voices and the budget gate](rune-voices.md) explains it. In short:

- a question counts toward the same daily limit of 20 messages per visitor;
- the call's worst-case cost is reserved against the cap before the call, and replaced with the real cost after;
- one call to one model, with no fallback model;
- the conversation is signed, and the signature covers each answer's list of citations. A rune's talk can't be replayed as a tutor talk.

The reservation for a tutor call allows extra for what the citations feature adds to the prompt. The API docs give no figure for that, so the allowance is a guess on the high side. The real cost replaces it after every call.

## The limits on a talk

- A question is 500 characters at most.
- A talk ends at 10 questions.
- An answer is capped at 1,500 output tokens, and one that runs past 50 seconds is ended so the budget settles.

## While the AI rests

The tutor has no settings of its own. It is on exactly when the rune voices are on, and it rests when they rest.

While it rests, the page still works. Ask a question and Kylver shows the matching passages as written, with labels and sources. Nothing is sent to an AI and nothing is spent.

## Turn it on

Set what the rune voices need, as listed in [Rune voices and the budget gate](rune-voices.md#turn-the-voices-on). On a local server the API key alone is enough. Then `npm run dev` and open `/tutor`.

## Privacy

Questions go to Anthropic, the AI provider, which keeps them for up to 30 days. Kylver doesn't store them. The page says so while the AI is on, and it tells learners not to share personal details.

## What is still owed

- Evals against the real model: invented facts, citations that don't support the sentence, divination and prompt injection. Each run costs money, so they wait on the owner's say.
- A measured figure for what citations add to a prompt.
