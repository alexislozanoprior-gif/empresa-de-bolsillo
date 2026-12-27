// Several agents work at once, so checking the money already spent is not enough: each task books its worst case first.
// Simplified from the real code. Run: node budget.mjs

export class Budget {
  constructor({ maxUsd, maxTasks }) { Object.assign(this, { maxUsd, maxTasks, spent: 0, booked: 0, tasks: 0 }); }

  /** Runs the task only if its worst case still fits next to everything already running. */
  async run(worstCase, task) {
    if (this.tasks >= this.maxTasks) throw new Error('Task limit reached');
    if (this.spent + this.booked + worstCase > this.maxUsd + 1e-9) throw new Error('Spending limit reached');
    this.tasks++; this.booked += worstCase;
    try {
      const { usd = 0, result } = await task();
      this.spent += usd;
      return result;
    } catch (e) {
      this.spent += e.usd ?? 0; // a failed task may have cost money too
      throw e;
    } finally {
      this.booked = Math.max(0, this.booked - worstCase);
    }
  }
}

if (import.meta.main) {
  const budget = new Budget({ maxUsd: 1, maxTasks: 14 });
  const task = async () => { await new Promise((r) => setTimeout(r, 20)); return { usd: 0.1, result: 'done' }; };
  const results = await Promise.allSettled([budget.run(0.4, task), budget.run(0.4, task), budget.run(0.4, task)]);
  console.log(results.map((r) => r.value ?? r.reason.message), `spent ${budget.spent.toFixed(2)} USD`);
}
