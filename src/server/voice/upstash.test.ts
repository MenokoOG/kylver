import { execFileSync } from "node:child_process";

import { expect, test } from "vitest";

import { voiceConfig } from "./config";
import { RESERVE_SCRIPT, SETTLE_SCRIPT, UpstashBudgetStore, VISITOR_SCRIPT } from "./upstash";

type Sent = { url: string; headers: Record<string, string>; command: (string | number)[] };

/** A stand-in for the REST API that answers from a list, and records what it was sent. */
function fake(answers: (() => Response)[]) {
  const sent: Sent[] = [];
  const send = (url: string, init: RequestInit) => {
    sent.push({ url, headers: init.headers as Record<string, string>, command: JSON.parse(String(init.body)) as (string | number)[] });
    const answer = answers.shift();
    return answer ? Promise.resolve(answer()) : Promise.reject(new Error("offline"));
  };
  return { store: new UpstashBudgetStore("https://example.upstash.io/", "token", send), sent };
}
const result = (value: unknown) => () => Response.json({ result: value });

test("each call is one atomic command with the token, sent to the store's address", async () => {
  const { store, sent } = fake([result(1), result(0), result(1), result(1), result("1234"), result(null)]);
  expect(await store.reserve("2026-12", 500, 20_000_000)).toBe(true);
  expect(await store.reserve("2026-12", 500, 20_000_000)).toBe(false);
  await store.settle("2026-12", 500, 120, "abc");
  expect(await store.countVisitor("2026-12-24", "hash", 20)).toBe(true);
  expect(await store.spent("2026-12")).toBe(1234);
  expect(await store.spent("2027-01")).toBe(0);

  expect(sent[0]).toEqual({
    url: "https://example.upstash.io",
    headers: { authorization: "Bearer token", "content-type": "application/json" },
    command: ["EVAL", RESERVE_SCRIPT, 1, "kylver:voice:month:2026-12", 500, 20_000_000, 5_356_800],
  });
  expect(sent[2]?.command).toEqual(["EVAL", SETTLE_SCRIPT, 2, "kylver:voice:month:2026-12", "kylver:voice:settled:abc", -380, 3600]);
  expect(sent[3]?.command).toEqual(["EVAL", VISITOR_SCRIPT, 1, "kylver:voice:visitor:2026-12-24:hash", 20, 86_400]);
  expect(sent[4]?.command).toEqual(["GET", "kylver:voice:month:2026-12"]);
});

test("a failed call is retried, then thrown so the caller makes no model call", async () => {
  const down = () => Response.json({ error: "ERR" }, { status: 500 });
  const once = fake([down, result(1)]);
  expect(await once.store.reserve("m", 1, 2)).toBe(true);

  const twice = fake([down, () => Response.json({ error: "WRONGPASS" })]);
  await expect(twice.store.reserve("m", 1, 2)).rejects.toThrow("budget store answered 200");
  expect(twice.sent).toHaveLength(2);

  const offline = fake([]);
  await expect(offline.store.countVisitor("d", "v", 1)).rejects.toThrow("offline");
  await expect(offline.store.settle("m", 1, 1, "id")).rejects.toThrow("offline");
  expect(offline.sent).toHaveLength(2 + 4);

  await expect(fake([result("junk")]).store.spent("m")).rejects.toThrow("bad total");
});

test("a shared store needs shared keys and an https address", () => {
  const base = { ANTHROPIC_API_KEY: "k", NODE_ENV: "production", UPSTASH_REDIS_REST_URL: "https://x.upstash.io", UPSTASH_REDIS_REST_TOKEN: "t" };
  expect(voiceConfig(base)).toEqual({ resting: "no signing keys" });
  expect(voiceConfig({ ...base, TRANSCRIPT_SIGNING_KEY: "s" })).toEqual({ resting: "no signing keys" });
  const keys = { TRANSCRIPT_SIGNING_KEY: "s", VISITOR_HASH_KEY: "v" };
  expect(voiceConfig({ ...base, ...keys, UPSTASH_REDIS_REST_URL: "http://x" })).toEqual({ resting: "budget store address isn't https" });
  const config = voiceConfig({ ...base, ...keys });
  expect(config).toMatchObject({ signingKey: "s", visitorHashKey: "v", cap: 20_000_000 });
  expect("store" in config && config.store).toBeInstanceOf(UpstashBudgetStore);
  expect(voiceConfig({ ...base, UPSTASH_REDIS_REST_TOKEN: "" })).toEqual({ resting: "no shared budget store" });
});

/**
 * Runs the real scripts in a real Redis. Off by default, since it needs Docker:
 *   docker run -d --rm --name kylver-redis-test redis:7-alpine
 *   KYLVER_REDIS_CONTAINER=kylver-redis-test npm test
 */
const container = process.env.KYLVER_REDIS_CONTAINER;

test.skipIf(!container)("the scripts hold the cap, settle once and count visitors in a real Redis", async () => {
  const send = (_url: string, init: RequestInit) => {
    const command = (JSON.parse(String(init.body)) as (string | number)[]).map(String);
    const out = execFileSync("docker", ["exec", String(container), "redis-cli", ...command], { encoding: "utf8" }).trim();
    if (out.startsWith("ERR") || out.includes("Error")) return Promise.resolve(Response.json({ error: out }, { status: 400 }));
    return Promise.resolve(Response.json({ result: out === "" ? null : /^-?\d+$/.test(out) ? Number(out) : out }));
  };
  const store = new UpstashBudgetStore("https://local", "none", send);
  const month = `test-${Date.now()}`;

  expect(await store.spent(month)).toBe(0);
  expect(await store.reserve(month, 60, 100)).toBe(true);
  expect(await store.reserve(month, 60, 100)).toBe(false);
  expect(await store.reserve(month, 40, 100)).toBe(true);
  expect(await store.spent(month)).toBe(100);
  await store.settle(month, 60, 10, `${month}-a`);
  await store.settle(month, 60, 10, `${month}-a`);
  expect(await store.spent(month)).toBe(50);
  await store.settle(month, 40, 0, `${month}-b`);
  await store.settle(month, 40, 0, `${month}-c`);
  expect(await store.spent(month)).toBe(0);
  const ttl = Number(execFileSync("docker", ["exec", String(container), "redis-cli", "TTL", `kylver:voice:month:${month}`], { encoding: "utf8" }));
  expect(ttl).toBeGreaterThan(5_000_000);

  expect(await store.countVisitor(month, "v", 2)).toBe(true);
  expect(await store.countVisitor(month, "v", 2)).toBe(true);
  expect(await store.countVisitor(month, "v", 2)).toBe(false);
  expect(await store.countVisitor(month, "w", 2)).toBe(true);
});
