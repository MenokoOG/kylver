// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import { NOTHING_FOUND, type TutorEvent, type TutorSource } from "@/domain/tutor/request";

import TutorPage, { metadata } from "../../app/tutor/page";
import { Tutor } from "./Tutor";

const lines = (...events: TutorEvent[]) => events.map((event) => `${JSON.stringify(event)}\n`).join("");
const MEANING: TutorSource = {
  id: "rune:fehu:meaning",
  title: "Fehu: meaning",
  label: "modern",
  text: "Meaning: Cattle, wealth.",
  cites: "Lawrence Jefferson II, Elder Futhark Academy rune data (2026)",
  href: "/rune/fehu",
};
const STANZA: TutorSource = {
  id: "rune:fehu:stanza:old-english",
  title: "Fehu: stanza",
  label: "historical",
  text: "Wealth is a comfort to all.",
  cites: "Bruce Dickins, Runic and Heroic Poems (1915), p. 13",
  href: "/rune/fehu",
  context: "The rune poems are much later than the Elder Futhark.",
};
const UNUSED: TutorSource = { ...MEANING, id: "rune:fehu:sound", title: "Fehu: sound", text: "Its sound is f." };
const done = (text: string, cited: string[], question = "What does fehu mean?"): TutorEvent => ({
  type: "done",
  turns: [{ role: "learner", text: question }, { role: "tutor", text, cited }],
  signature: "a".repeat(64),
});

function server(reply: () => Response, available = true) {
  const posts: unknown[] = [];
  vi.stubGlobal("fetch", (url: string, init?: RequestInit) => {
    if (url === "/api/tutor/status") return Promise.resolve(Response.json({ available }));
    posts.push(JSON.parse(String(init?.body)));
    return Promise.resolve(reply());
  });
  return posts;
}
const ask = (text: string) => {
  fireEvent.change(screen.getByLabelText("Ask about the runes"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Ask" }));
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

test("an answer is shown as plain text with numbered marks, and only the passages it cites are listed", async () => {
  const posts = server(
    () =>
      new Response(
        lines(
          { type: "sources", sources: [MEANING, UNUSED, STANZA] },
          { type: "text", block: 1, text: "The poem calls wealth a comfort. " },
          { type: "cite", block: 1, id: STANZA.id },
          { type: "text", block: 2, text: "Kylver's <b>modern</b> note says cattle." },
          { type: "cite", block: 2, id: MEANING.id },
          { type: "cite", block: 2, id: MEANING.id },
          { type: "cite", block: 2, id: STANZA.id },
          { type: "cite", block: 3, id: "rune:made:up" },
          done("The poem calls wealth a comfort. Kylver's <b>modern</b> note says cattle.", [STANZA.id, MEANING.id]),
        ),
      ),
  );
  render(<Tutor />);
  expect(screen.getByRole("status").textContent).toBe("Waking the tutor…");
  await screen.findByLabelText("Ask about the runes");
  expect(screen.getByText(/An AI answers, working only from passages/)).toBeTruthy();
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Ask" }).disabled).toBe(true);
  ask("What does fehu mean?");
  await screen.findByText(/Kylver's <b>modern<\/b> note says cattle\./);
  expect(document.querySelector("b")).toBeNull();

  const exchange = screen.getByRole("list", { name: "Your questions and the answers" });
  expect(within(exchange).getByText("What does fehu mean?", { exact: false })).toBeTruthy();
  // Marks are numbered by first use: the stanza is 1, the meaning is 2. A made-up id gets no entry.
  expect([...exchange.querySelectorAll("sup")].map((mark) => mark.textContent)).toEqual(["[1]", "[2]", "[1]"]);
  const sources = [...exchange.querySelectorAll("ol ol > li")];
  expect(sources.map((item) => item.querySelector("strong")?.textContent)).toEqual([STANZA.title, MEANING.title]);
  expect(sources[0]?.textContent).toContain("historical");
  expect(sources[0]?.textContent).toContain("Bruce Dickins, Runic and Heroic Poems (1915), p. 13");
  expect(sources[0]?.textContent).toContain("The rune poems are much later than the Elder Futhark.");
  expect(sources[1]?.textContent).toContain("modern");
  expect(sources[0]?.querySelector("a")?.getAttribute("href")).toBe("/rune/fehu");
  expect(screen.queryByText(UNUSED.text)).toBeNull();
  expect(screen.queryByText(/No passage from Kylver/)).toBeNull();
  expect(screen.getByText(/Your questions go to Anthropic/)).toBeTruthy();

  await waitFor(() => expect(screen.getByLabelText<HTMLInputElement>("Ask about the runes").value).toBe(""));
  expect(posts[0]).toEqual({ turns: [], message: "What does fehu mean?" });
  ask("And its sound?");
  await waitFor(() => expect(posts).toHaveLength(2));
  expect(posts[1]).toMatchObject({ signature: "a".repeat(64), message: "And its sound?", turns: [{ role: "learner" }, { role: "tutor", cited: [STANZA.id, MEANING.id] }] });
});

test("an answer that cites nothing says so, and the line for no match stands alone", async () => {
  let reply = () => new Response(lines({ type: "sources", sources: [MEANING] }, { type: "text", block: 0, text: "Runes are old." }, done("Runes are old.", [])));
  server(() => reply());
  render(<Tutor />);
  await screen.findByLabelText("Ask about the runes");
  fireEvent.click(screen.getByRole("button", { name: "What does fehu mean?" }));
  await screen.findByText("Runes are old.");
  await screen.findByText(/No passage from Kylver's content is cited for this answer/);
  expect(screen.queryByRole("group", { name: "Questions to try" })).toBeNull();

  reply = () => new Response(lines({ type: "sources", sources: [] }, { type: "text", block: 0, text: NOTHING_FOUND }, done(NOTHING_FOUND, [], "weather")));
  ask("weather");
  await screen.findByText(NOTHING_FOUND);
  expect(screen.getAllByText(/No passage from Kylver's content is cited/)).toHaveLength(1);
});

test("while the AI rests the page says so and shows the matching passages as written", async () => {
  let reply = () => new Response(lines({ type: "sources", sources: [MEANING, STANZA] }, { type: "resting" }));
  const posts = server(() => reply(), false);
  render(<Tutor />);
  await screen.findByText(/The tutor's AI is resting, so nothing is sent to an AI/);
  expect(screen.queryByText(/Your questions go to Anthropic/)).toBeNull();
  ask("What does fehu mean?");
  await screen.findByText(/Here is what Kylver's content says/);
  expect(screen.getByText(MEANING.text)).toBeTruthy();
  expect(screen.getByText(STANZA.text)).toBeTruthy();
  expect(document.querySelector("sup")).toBeNull();
  await waitFor(() => expect(screen.getByLabelText<HTMLInputElement>("Ask about the runes").value).toBe(""));

  reply = () => new Response(lines({ type: "sources", sources: [] }, { type: "resting" }));
  ask("weather");
  await screen.findByText(NOTHING_FOUND);
  // A resting talk has no signed turns to carry.
  expect(posts[1]).toEqual({ turns: [], message: "weather" });
  cleanup();

  // The AI can go to rest between the page loading and the question.
  server(() => new Response(lines({ type: "sources", sources: [MEANING] }, { type: "resting" })));
  render(<Tutor />);
  await screen.findByText(/An AI answers/);
  ask("fehu");
  await screen.findByText(/The tutor's AI is resting/);
  cleanup();

  vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
  render(<Tutor />);
  await screen.findByText(/The tutor's AI is resting/);
});

test("a refusal, a stream error and a network failure are each told to the learner, and the question stays to send again", async () => {
  let reply = () => Response.json({ error: "That's all the questions for today. Come back tomorrow." }, { status: 429 });
  server(() => reply());
  render(<Tutor />);
  await screen.findByLabelText("Ask about the runes");
  ask("hi there");
  expect((await screen.findByRole("alert")).textContent).toContain("all the questions for today");
  expect(screen.getByLabelText<HTMLInputElement>("Ask about the runes").value).toBe("hi there");
  await waitFor(() => expect(screen.queryByText("You asked:")).toBeNull());

  reply = () => new Response(lines({ type: "sources", sources: [MEANING] }, { type: "text", block: 0, text: "Fehu is" }, { type: "error", message: "The tutor was cut off. Try again." }));
  ask("hi there");
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("The tutor was cut off. Try again."));
  // What did arrive stays on the page.
  expect(screen.getByText("Fehu is")).toBeTruthy();

  reply = () => new Response("not json", { status: 500 });
  ask("hi there");
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("The tutor didn't answer. Try again."));
  reply = () => new Response(null, { status: 200 });
  ask("hi there");
  await waitFor(() => expect(screen.getByRole<HTMLButtonElement>("button", { name: "Ask" }).disabled).toBe(false));
  reply = () => {
    throw new Error("offline");
  };
  ask("hi there");
  await waitFor(() => expect(screen.getByRole<HTMLButtonElement>("button", { name: "Ask" }).disabled).toBe(false));
  expect(screen.getByRole("alert").textContent).toBe("The tutor didn't answer. Try again.");
  fireEvent.submit(screen.getByLabelText("Ask about the runes").closest("form")!);
});

test("a talk that has reached 10 questions shows its end", async () => {
  const turns = Array.from({ length: 20 }, (_, n) => (n % 2 === 0 ? { role: "learner" as const, text: `q${n}` } : { role: "tutor" as const, text: `a${n}`, cited: [] }));
  server(() => new Response(lines({ type: "sources", sources: [] }, { type: "text", block: 0, text: "a" }, { type: "done", turns, signature: "b".repeat(64) })));
  render(<Tutor />);
  await screen.findByLabelText("Ask about the runes");
  ask("hi");
  await screen.findByText("This talk has reached its end. Reload the page to start a new one.");
  expect(screen.queryByLabelText("Ask about the runes")).toBeNull();
});

test("the page has its heading and title", () => {
  server(() => new Response(""));
  expect(renderToStaticMarkup(<TutorPage />)).toContain("<h1>Ask the tutor</h1>");
  expect(metadata.title).toBe("Ask the tutor · Kylver");
});
