// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, expect, test, vi } from "vitest";

import type { VoiceEvent } from "@/domain/voice/request";

import { GET as health } from "../../app/api/health/route";
import { GET } from "../../app/api/voice/status/route";
import { POST } from "../../app/api/voice/route";
import RunePage from "../../app/rune/[id]/page";
import SpeakPage, { generateMetadata, generateStaticParams } from "../../app/rune/[id]/speak/page";
import { readEvents } from "./readEvents";
import { RuneVoice } from "./RuneVoice";

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("not found");
  },
}));

const at = (id: string) => ({ params: Promise.resolve({ id }) });
const lines = (...events: VoiceEvent[]) => events.map((event) => `${JSON.stringify(event)}\n`).join("");
const DONE: VoiceEvent = {
  type: "done",
  turns: [{ role: "learner", text: "Who are you?" }, { role: "rune", text: "I am <b>Fehu</b>." }],
  signature: "a".repeat(64),
};

function server(reply: () => Response, available = true) {
  const posts: unknown[] = [];
  vi.stubGlobal("fetch", (url: string, init?: RequestInit) => {
    if (url === "/api/voice/status") return Promise.resolve(Response.json({ available }));
    posts.push(JSON.parse(String(init?.body)));
    return Promise.resolve(reply());
  });
  return posts;
}
const ask = (text: string) => {
  fireEvent.change(screen.getByLabelText("Ask Fehu"), { target: { value: text } });
  fireEvent.click(screen.getByRole("button", { name: "Ask" }));
};

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("a learner asks, the rune answers as plain text, and the next message carries the signed talk", async () => {
  const posts = server(() => new Response(lines({ type: "text", text: "I am " }, { type: "text", text: "<b>Fehu</b>." }, DONE)));
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  expect(screen.getByRole("status").textContent).toBe("Waking Fehu…");
  await screen.findByLabelText("Ask Fehu");
  expect(screen.getByRole<HTMLButtonElement>("button", { name: "Ask" }).disabled).toBe(true);
  ask("Who are you?");
  await screen.findByText("I am <b>Fehu</b>.");
  expect(document.querySelector("b")).toBeNull();
  await waitFor(() => expect(screen.getByLabelText<HTMLInputElement>("Ask Fehu").value).toBe(""));
  expect(posts[0]).toEqual({ runeId: "fehu", turns: [], message: "Who are you?" });
  ask("And your sound?");
  await waitFor(() => expect(posts).toHaveLength(2));
  expect(posts[1]).toMatchObject({ turns: DONE.type === "done" ? DONE.turns : [], signature: "a".repeat(64) });
});

test("a refusal, a stream error and a network failure are each told to the learner", async () => {
  let reply = () => Response.json({ error: "That's all the talking for today. Come back tomorrow." }, { status: 429 });
  server(() => reply());
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  await screen.findByLabelText("Ask Fehu");
  ask("hi");
  expect((await screen.findByRole("alert")).textContent).toContain("all the talking for today");
  reply = () => new Response(lines({ type: "text", text: "I" }, { type: "error", message: "The rune was cut off. Try again." }));
  ask("hi");
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("The rune was cut off. Try again."));
  reply = () => new Response("not json", { status: 500 });
  ask("hi");
  await waitFor(() => expect(screen.getByRole("alert").textContent).toBe("The rune didn't answer. Try again."));
  reply = () => {
    throw new Error("offline");
  };
  ask("hi");
  await waitFor(() => expect(screen.getByRole<HTMLButtonElement>("button", { name: "Ask" }).disabled).toBe(false));
  expect(screen.getByRole("alert").textContent).toBe("The rune didn't answer. Try again.");
});

test("a resting voice says so, before or after a first message", async () => {
  server(() => Response.json({ error: "x" }, { status: 503 }), false);
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  await screen.findByText("Fehu is resting right now. The lessons still work.");
  cleanup();

  server(() => Response.json({ error: "The runes are resting until next month. The lessons still work." }, { status: 503 }));
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  await screen.findByLabelText("Ask Fehu");
  ask("hi");
  await screen.findByText("The runes are resting until next month. The lessons still work.");
  expect(screen.queryByLabelText("Ask Fehu")).toBeNull();
  cleanup();

  vi.stubGlobal("fetch", () => Promise.reject(new Error("offline")));
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  await screen.findByText("Fehu is resting right now. The lessons still work.");
});

test("a talk that has reached 20 messages shows its end", async () => {
  const turns = Array.from({ length: 40 }, (_, n) => ({ role: n % 2 === 0 ? ("learner" as const) : ("rune" as const), text: `t${n}` }));
  server(() => new Response(lines({ type: "done", turns, signature: "b".repeat(64) })));
  render(<RuneVoice runeId="fehu" name="Fehu" />);
  await screen.findByLabelText("Ask Fehu");
  ask("hi");
  await screen.findByText("This talk has reached its end. Reload the page to start a new one.");
});

test("events are read across split chunks", async () => {
  const bytes = new TextEncoder().encode(lines({ type: "text", text: "ᚠ one" }, { type: "text", text: "two" }));
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes.slice(0, 20));
      controller.enqueue(bytes.slice(20));
      controller.close();
    },
  });
  const seen: VoiceEvent[] = [];
  await readEvents(body, (event) => seen.push(event));
  expect(seen).toEqual([{ type: "text", text: "ᚠ one" }, { type: "text", text: "two" }]);
});

test("every rune has a talk page, linked from its lesson, that waits to learn if the voice is on", async () => {
  expect(generateStaticParams()).toHaveLength(24);
  expect((await generateMetadata(at("fehu"))).title).toBe("Talk with fehu · Kylver");
  const html = renderToStaticMarkup(await SpeakPage(at("ansuz")));
  expect(html).toContain("<h1>Talk with Ansuz</h1>");
  expect(html).toContain("Waking Ansuz");
  // The AI and privacy notices belong to a live voice, so they aren't in the prebuilt page.
  expect(html).not.toContain("An AI plays the rune");
  expect(html).toContain('href="/rune/ansuz"');
  await expect(SpeakPage(at("nope"))).rejects.toThrow("not found");
  expect(renderToStaticMarkup(await RunePage(at("ansuz")))).toContain('href="/rune/ansuz/speak"');
});

test("the AI and privacy notices show with a live voice and stay away from a resting one", async () => {
  const notices = { intro: <p>An AI plays the rune.</p>, outro: <p>Your messages go to Anthropic.</p> };
  server(() => new Response(""));
  render(<RuneVoice runeId="fehu" name="Fehu" {...notices} />);
  await screen.findByLabelText("Ask Fehu");
  expect(screen.getByText("An AI plays the rune.")).toBeTruthy();
  expect(screen.getByText("Your messages go to Anthropic.")).toBeTruthy();
  cleanup();
  server(() => new Response(""), false);
  render(<RuneVoice runeId="fehu" name="Fehu" {...notices} />);
  await screen.findByText("Fehu is resting right now. The lessons still work.");
  expect(screen.queryByText("An AI plays the rune.")).toBeNull();
  expect(screen.queryByText("Your messages go to Anthropic.")).toBeNull();
});

test("with no key the routes answer that the voice is resting", async () => {
  vi.stubEnv("ANTHROPIC_API_KEY", "");
  expect(await health().json()).toEqual({ ok: true });
  expect(await (await GET()).json()).toEqual({ available: false });
  const post = (body: string) => POST(new Request("http://localhost/api/voice", { method: "POST", body }));
  expect((await post('{"runeId":"fehu","turns":[],"message":"hi"}')).status).toBe(503);
  expect((await post("{not json")).status).toBe(503);
  expect((await post("x".repeat(200_001))).status).toBe(503);
});
