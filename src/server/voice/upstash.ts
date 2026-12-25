import type { BudgetStore } from "./budget";

const PREFIX = "kylver:voice";
const TIMEOUT_MS = 2000;
/** Month totals outlive their month by a while, for a look back. Visitor counts live a day. */
const MONTH_TTL_SECONDS = 62 * 24 * 60 * 60;
const DAY_TTL_SECONDS = 24 * 60 * 60;
const SETTLED_TTL_SECONDS = 60 * 60;

/** Adds to the month only if the total stays within the cap. One script, so two calls can't both squeeze in. */
export const RESERVE_SCRIPT = `
local total = tonumber(redis.call('GET', KEYS[1]) or '0')
local amount = tonumber(ARGV[1])
if total + amount > tonumber(ARGV[2]) then return 0 end
redis.call('INCRBY', KEYS[1], amount)
redis.call('EXPIRE', KEYS[1], tonumber(ARGV[3]))
return 1`;

/** Swaps a reservation for the real cost, once. A retry after a lost answer finds the marker and does nothing. */
export const SETTLE_SCRIPT = `
if not redis.call('SET', KEYS[2], '1', 'NX', 'EX', tonumber(ARGV[2])) then return 0 end
local total = redis.call('INCRBY', KEYS[1], tonumber(ARGV[1]))
if total < 0 then redis.call('SET', KEYS[1], '0', 'KEEPTTL') end
return 1`;

export const VISITOR_SCRIPT = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then redis.call('EXPIRE', KEYS[1], tonumber(ARGV[2])) end
if count > tonumber(ARGV[1]) then return 0 end
return 1`;

type Send = (url: string, init: RequestInit) => Promise<Response>;

/**
 * Counts spend in Upstash Redis over its REST API, so every server instance shares one total.
 * Any failure throws, and the caller treats a throw as "no model call".
 */
export class UpstashBudgetStore implements BudgetStore {
  readonly #url: string;
  readonly #token: string;
  readonly #send: Send;

  constructor(url: string, token: string, send: Send = fetch) {
    this.#url = url.replace(/\/+$/, "");
    this.#token = token;
    this.#send = send;
  }

  async #command(command: (string | number)[], attempts: number): Promise<unknown> {
    let problem: unknown;
    for (let attempt = 0; attempt < attempts; attempt += 1) {
      try {
        const response = await this.#send(this.#url, {
          method: "POST",
          headers: { authorization: `Bearer ${this.#token}`, "content-type": "application/json" },
          body: JSON.stringify(command),
          signal: AbortSignal.timeout(TIMEOUT_MS),
        });
        const answer = (await response.json()) as { result?: unknown; error?: unknown };
        if (response.ok && answer.error === undefined) return answer.result;
        problem = new Error(`budget store answered ${response.status}`);
      } catch (error) {
        problem = error;
      }
    }
    throw problem;
  }

  async reserve(month: string, amount: number, cap: number): Promise<boolean> {
    const key = `${PREFIX}:month:${month}`;
    return (await this.#command(["EVAL", RESERVE_SCRIPT, 1, key, amount, cap, MONTH_TTL_SECONDS], 2)) === 1;
  }

  async settle(month: string, reserved: number, actual: number, id: string): Promise<void> {
    const keys = [`${PREFIX}:month:${month}`, `${PREFIX}:settled:${id}`];
    await this.#command(["EVAL", SETTLE_SCRIPT, 2, ...keys, actual - reserved, SETTLED_TTL_SECONDS], 4);
  }

  async countVisitor(day: string, visitor: string, limit: number): Promise<boolean> {
    const key = `${PREFIX}:visitor:${day}:${visitor}`;
    return (await this.#command(["EVAL", VISITOR_SCRIPT, 1, key, limit, DAY_TTL_SECONDS], 2)) === 1;
  }

  async spent(month: string): Promise<number> {
    const total = Number((await this.#command(["GET", `${PREFIX}:month:${month}`], 2)) ?? 0);
    if (!Number.isFinite(total)) throw new Error("budget store holds a bad total");
    return total;
  }
}
