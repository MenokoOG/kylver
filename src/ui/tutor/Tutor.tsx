"use client";

import Link from "next/link";
import { type FormEvent, useEffect, useState } from "react";

import { MAX_TUTOR_MESSAGES, NOTHING_FOUND, type TutorEvent, type TutorSource, type TutorTurn } from "@/domain/tutor/request";
import { MAX_MESSAGE_LENGTH } from "@/domain/voice/request";

import site from "../site/Site.module.css";
import { readEvents } from "../voice/readEvents";
import voice from "../voice/Voice.module.css";
import styles from "./Tutor.module.css";

const NO_ANSWER = "The tutor didn't answer. Try again.";
const EXAMPLES = ["What does fehu mean?", "Which runes are linked to Odin?", "How old is the vegvísir?", "What is the rune poem?"];

/** One piece of an answer, with the passages it cites. */
interface Segment {
  block: number;
  text: string;
  cites: string[];
}

/** One question and what came back for it. */
interface Exchange {
  question: string;
  segments: Segment[];
  sources: TutorSource[];
  /** True when the passages are all there is, because no AI was called. */
  resting: boolean;
  finished: boolean;
}

function withPiece(segments: readonly Segment[], block: number, change: (segment: Segment) => Segment): Segment[] {
  const found = segments.some((segment) => segment.block === block);
  const all = found ? segments : [...segments, { block, text: "", cites: [] }];
  return all.map((segment) => (segment.block === block ? change(segment) : segment));
}

function SourceList({ sources, numbered }: { sources: readonly TutorSource[]; numbered: boolean }) {
  const List = numbered ? "ol" : "ul";
  return (
    <List className={styles.sources}>
      {sources.map((source) => (
        <li key={source.id}>
          <strong>{source.title}</strong>
          <p>{source.text}</p>
          <p className={styles.meta}>
            <span className={styles.label}>{source.label}</span>
            <cite>{source.cites}</cite>
          </p>
          {source.context !== undefined && <p className={site.small}>{source.context}</p>}
          <Link href={source.href}>See it in Kylver</Link>
        </li>
      ))}
    </List>
  );
}

function Answer({ exchange }: { exchange: Exchange }) {
  const { segments, sources, resting, finished } = exchange;
  if (resting) {
    return sources.length === 0 ? (
      <p>{NOTHING_FOUND}</p>
    ) : (
      <>
        <p>Here is what Kylver&apos;s content says. These are the passages that best match your question, word for word.</p>
        <SourceList sources={sources} numbered={false} />
      </>
    );
  }
  // Sources are numbered in the order the answer first cites them.
  const order = [...new Set(segments.flatMap((segment) => segment.cites))];
  const cited = order.flatMap((id) => sources.find((source) => source.id === id) ?? []);
  const text = segments.map((segment) => segment.text).join("");
  return (
    <>
      <p className={styles.answer}>
        {segments.map((segment) => (
          <span key={segment.block}>
            {segment.text}
            {segment.cites.map((id) => (
              <sup key={id} className={styles.mark}>
                [{order.indexOf(id) + 1}]
              </sup>
            ))}
          </span>
        ))}
        {!finished && text === "" && "…"}
      </p>
      {cited.length > 0 && (
        <>
          <p className={styles.heading}>From Kylver&apos;s content</p>
          <SourceList sources={cited} numbered />
        </>
      )}
      {finished && cited.length === 0 && text !== NOTHING_FOUND && (
        <p className={site.small}>No passage from Kylver&apos;s content is cited for this answer, so don&apos;t take it as sourced.</p>
      )}
    </>
  );
}

/**
 * Ask a question and get an answer built from Kylver's own content. The answer is shown as plain
 * text, never as markup, and every source under it is a passage the server found, not one the AI named.
 */
export function Tutor() {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [turns, setTurns] = useState<TutorTurn[]>([]);
  const [signature, setSignature] = useState<string>();
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/api/tutor/status")
      .then((response) => response.json() as Promise<{ available?: boolean }>)
      .then((status) => live && setAvailable(status.available === true))
      .catch(() => live && setAvailable(false));
    return () => {
      live = false;
    };
  }, []);

  const ended = turns.length / 2 >= MAX_TUTOR_MESSAGES;

  async function ask(question: string) {
    const message = question.trim();
    if (message === "" || busy) return;
    setBusy(true);
    setProblem("");
    const at = exchanges.length;
    setExchanges((all) => [...all, { question: message, segments: [], sources: [], resting: false, finished: false }]);
    const change = (update: (exchange: Exchange) => Exchange) => setExchanges((all) => all.map((exchange, index) => (index === at ? update(exchange) : exchange)));
    let answered = false;
    const onEvent = (event: TutorEvent) => {
      if (event.type === "sources") change((exchange) => ({ ...exchange, sources: event.sources }));
      if (event.type === "text") change((exchange) => ({ ...exchange, segments: withPiece(exchange.segments, event.block, (segment) => ({ ...segment, text: segment.text + event.text })) }));
      if (event.type === "cite") {
        // A mark is drawn only for a passage the server sent with this answer.
        change((exchange) => ({
          ...exchange,
          segments: !exchange.sources.some((source) => source.id === event.id)
            ? exchange.segments
            : withPiece(exchange.segments, event.block, (segment) => (segment.cites.includes(event.id) ? segment : { ...segment, cites: [...segment.cites, event.id] })),
        }));
      }
      if (event.type === "error") setProblem(event.message);
      if (event.type === "resting") {
        answered = true;
        setAvailable(false);
        change((exchange) => ({ ...exchange, resting: true, finished: true }));
      }
      if (event.type === "done") {
        answered = true;
        setTurns(event.turns);
        setSignature(event.signature);
        change((exchange) => ({ ...exchange, finished: true }));
      }
    };
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ turns, message, ...(signature === undefined ? {} : { signature }) }),
      });
      if (!response.ok || response.body === null) {
        const refusal = (await response.json().catch(() => ({}))) as { error?: string };
        setProblem(refusal.error ?? NO_ANSWER);
      } else {
        await readEvents<TutorEvent>(response.body, onEvent);
      }
    } catch {
      setProblem(NO_ANSWER);
    }
    if (answered) setText("");
    // A question that got no answer is taken back off the page, and stays in the box to send again.
    else setExchanges((all) => all.filter((exchange, index) => index !== at || exchange.segments.some((segment) => segment.text !== "")));
    setBusy(false);
  }

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void ask(text);
  };

  if (available === null) return <p role="status">Waking the tutor…</p>;

  return (
    <>
      {available ? (
        <p className={site.lede}>
          An AI answers, working only from passages of Kylver&apos;s own content, and the passages it used are listed under each
          answer. It can still be wrong, so check the passages.
        </p>
      ) : (
        <p className={site.lede}>
          The tutor&apos;s AI is resting, so nothing is sent to an AI. Ask anyway: Kylver finds the passages of its own content
          that match your question and shows them as written.
        </p>
      )}
      {exchanges.length === 0 && (
        <div className={styles.examples} role="group" aria-label="Questions to try">
          {EXAMPLES.map((example) => (
            <button key={example} type="button" disabled={busy} onClick={() => void ask(example)}>
              {example}
            </button>
          ))}
        </div>
      )}
      <ol className={voice.turns} aria-label="Your questions and the answers">
        {exchanges.map((exchange, at) => (
          <li key={at} className={styles.exchange}>
            <p className={styles.question}>
              <strong>You asked:</strong> {exchange.question}
            </p>
            <div className={styles.reply} aria-live="polite" aria-busy={!exchange.finished && busy}>
              <Answer exchange={exchange} />
            </div>
          </li>
        ))}
      </ol>
      {problem !== "" && <p role="alert">{problem}</p>}
      {ended ? (
        <p role="status">This talk has reached its end. Reload the page to start a new one.</p>
      ) : (
        <form className={voice.form} onSubmit={submit}>
          <label>
            Ask about the runes
            <input type="text" value={text} maxLength={MAX_MESSAGE_LENGTH} autoComplete="off" onChange={(event) => setText(event.target.value)} />
          </label>
          <button type="submit" disabled={busy || text.trim() === ""}>
            {busy ? "Looking" : "Ask"}
          </button>
        </form>
      )}
      {available && (
        <p className={site.small}>
          Your questions go to Anthropic, the AI provider, which keeps them for up to 30 days. Kylver doesn&apos;t store them.
          Don&apos;t share personal details. Reading runes for fortune-telling is modern and outside what Kylver teaches.
        </p>
      )}
    </>
  );
}
