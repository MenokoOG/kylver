"use client";

import { type FormEvent, type ReactNode, useEffect, useState } from "react";

import type { RuneId } from "@/domain/content-schema";
import { MAX_LEARNER_MESSAGES, MAX_MESSAGE_LENGTH, type Turn, type VoiceEvent } from "@/domain/voice/request";

import { readEvents } from "./readEvents";
import styles from "./Voice.module.css";

const NO_ANSWER = "The rune didn't answer. Try again.";

/** A conversation with one rune. The reply is shown as plain text, never as markup. */
interface Props {
  runeId: RuneId;
  name: string;
  /** Shown in place of the plain resting line while the voice is off. */
  resting?: ReactNode;
  /** Shown above and below the talk, and only while the voice is on: what the AI is, and where messages go. */
  intro?: ReactNode;
  outro?: ReactNode;
}

export function RuneVoice({ runeId, name, resting, intro, outro }: Props) {
  const [available, setAvailable] = useState<boolean | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [signature, setSignature] = useState<string>();
  const [asked, setAsked] = useState("");
  const [reply, setReply] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    let live = true;
    fetch("/api/voice/status")
      .then((response) => response.json() as Promise<{ available?: boolean }>)
      .then((status) => live && setAvailable(status.available === true))
      .catch(() => live && setAvailable(false));
    return () => {
      live = false;
    };
  }, []);

  const ended = turns.length / 2 >= MAX_LEARNER_MESSAGES;

  async function send(event: FormEvent) {
    event.preventDefault();
    const message = text.trim();
    if (message === "" || busy) return;
    setBusy(true);
    setProblem("");
    setAsked(message);
    setReply("");
    let finished = false;
    const onEvent = (voice: VoiceEvent) => {
      if (voice.type === "text") setReply((soFar) => soFar + voice.text);
      if (voice.type === "error") setProblem(voice.message);
      if (voice.type === "done") {
        finished = true;
        setTurns(voice.turns);
        setSignature(voice.signature);
        setText("");
      }
    };
    try {
      const response = await fetch("/api/voice", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ runeId, turns, message, ...(signature === undefined ? {} : { signature }) }),
      });
      if (!response.ok || response.body === null) {
        const refusal = (await response.json().catch(() => ({}))) as { error?: string };
        setProblem(refusal.error ?? NO_ANSWER);
        if (response.status === 503) setAvailable(false);
      } else {
        await readEvents(response.body, onEvent);
      }
    } catch {
      setProblem(NO_ANSWER);
    }
    if (finished) {
      setAsked("");
      setReply("");
    }
    setBusy(false);
  }

  if (available === null) return <p role="status">Waking {name}…</p>;
  if (!available && turns.length === 0) {
    if (problem === "" && resting !== undefined) return resting;
    return <p role="status">{problem || `${name} is resting right now. The lessons still work.`}</p>;
  }

  return (
    <>
      {intro}
      <ol className={styles.turns} aria-label={`Your talk with ${name}`}>
        {turns.map((turn, at) => (
          <li key={at} className={turn.role === "rune" ? styles.rune : styles.learner}>
            <strong>{turn.role === "rune" ? name : "You"}</strong>
            <p>{turn.text}</p>
          </li>
        ))}
        {asked !== "" && (
          <li className={styles.learner}>
            <strong>You</strong>
            <p>{asked}</p>
          </li>
        )}
        {asked !== "" && (
          <li className={styles.rune} aria-live="polite" aria-busy={busy}>
            <strong>{name}</strong>
            <p>{reply || (busy ? "…" : "")}</p>
          </li>
        )}
      </ol>
      {problem !== "" && <p role="alert">{problem}</p>}
      {ended ? (
        <p role="status">This talk has reached its end. Reload the page to start a new one.</p>
      ) : (
        <form className={styles.form} onSubmit={(event) => void send(event)}>
          <label>
            Ask {name}
            <input
              type="text"
              value={text}
              maxLength={MAX_MESSAGE_LENGTH}
              autoComplete="off"
              onChange={(event) => setText(event.target.value)}
            />
          </label>
          <button type="submit" disabled={busy || text.trim() === ""}>
            {busy ? "Listening" : "Ask"}
          </button>
        </form>
      )}
      {outro}
    </>
  );
}
