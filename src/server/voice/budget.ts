/** Where spend is counted. Amounts are millionths of a dollar. Every method must be atomic. */
export interface BudgetStore {
  /** Adds the amount to the month's total only if the total stays within the cap. */
  reserve(month: string, amount: number, cap: number): Promise<boolean>;
  /** Swaps a reservation for what the call really cost. The id makes a repeat of the same settle harmless. */
  settle(month: string, reserved: number, actual: number, id: string): Promise<void>;
  /** Counts one message for a visitor. False once the visitor is past the day's limit. */
  countVisitor(day: string, visitor: string, limit: number): Promise<boolean>;
  spent(month: string): Promise<number>;
}

/**
 * Counts in this process's memory. Good for one local server and for tests. It forgets on restart
 * and isn't shared between serverless instances, so it can't hold a cap on a public host.
 */
export class MemoryBudgetStore implements BudgetStore {
  readonly #months = new Map<string, number>();
  readonly #visitors = new Map<string, number>();
  readonly #settled = new Set<string>();

  reserve(month: string, amount: number, cap: number): Promise<boolean> {
    const total = (this.#months.get(month) ?? 0) + amount;
    if (total > cap) return Promise.resolve(false);
    this.#months.set(month, total);
    return Promise.resolve(true);
  }

  settle(month: string, reserved: number, actual: number, id: string): Promise<void> {
    if (this.#settled.has(id)) return Promise.resolve();
    this.#settled.add(id);
    this.#months.set(month, Math.max(0, (this.#months.get(month) ?? 0) - reserved + actual));
    return Promise.resolve();
  }

  countVisitor(day: string, visitor: string, limit: number): Promise<boolean> {
    for (const key of this.#visitors.keys()) if (!key.startsWith(`${day}|`)) this.#visitors.delete(key);
    const key = `${day}|${visitor}`;
    const count = (this.#visitors.get(key) ?? 0) + 1;
    if (count > limit) return Promise.resolve(false);
    this.#visitors.set(key, count);
    return Promise.resolve(true);
  }

  spent(month: string): Promise<number> {
    return Promise.resolve(this.#months.get(month) ?? 0);
  }
}

/**
 * Why the store failed, for the server log: the store's HTTP status, or the kind of error and its
 * network code. Never the address, the token or anything a visitor sent.
 */
export function storeFailure(error: unknown): string {
  if (!(error instanceof Error)) return "unknown error";
  if (/^budget store answered \d+$/.test(error.message)) return error.message;
  const code = (error.cause as { code?: unknown } | undefined)?.code;
  return typeof code === "string" ? `${error.name} ${code}` : error.name;
}
