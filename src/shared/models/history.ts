export type HistoryState<T> = {
  past: T[];
  present: T;
  future: T[];
};

const clone = <T>(state: T): T => JSON.parse(JSON.stringify(state));

export class History<T> {
  private history: Record<string, HistoryState<T>>;
  private maxSize: number;

  constructor(maxSize: number) {
    this.maxSize = maxSize;
    this.history = {};
  }

  init(id: string | null | undefined, initialState?: T) {
    if (!id) return;
    this.history[id] = { past: [], present: initialState || ({} as T), future: [] };
  }

  update(id: string | null | undefined, newState: T) {
    if (!id) return;
    const state = this.history[id];
    if (!state) return;

    if (JSON.stringify(state.present) === JSON.stringify(newState)) {
      return clone(newState);
    }

    if (state.past.length >= this.maxSize) {
      state.past.shift();
    }

    state.past.push(state.present);
    state.present = newState;
    state.future = [];
    return clone(newState);
  }

  undo(id?: string | null) {
    if (!id) return;
    const state = this.history[id];
    if (!state?.past.length) return;
    const previous = state.past.pop()!;
    state.future.unshift(state.present);
    state.present = previous;
    return clone(previous);
  }

  redo(id?: string | null) {
    if (!id) return;
    const state = this.history[id];
    if (!state?.future.length) return;
    const next = state.future.shift()!;
    if (state.past.length >= this.maxSize) {
      state.past.shift();
    }
    state.past.push(state.present);
    state.present = next;
    return clone(next);
  }

  getPresent(id?: string | null): T | null {
    if (!id) return null;
    return this.history[id]?.present ?? null;
  }

  canUndo(id?: string | null): boolean {
    if (!id) return false;
    return (this.history[id]?.past.length ?? 0) > 0;
  }

  canRedo(id?: string | null): boolean {
    if (!id) return false;
    return (this.history[id]?.future.length ?? 0) > 0;
  }

  remove(id?: string | null) {
    if (!id) return;
    delete this.history[id];
  }

  clear() {
    Object.keys(this.history).forEach((key) => delete this.history[key]);
  }

  state(id?: string | null): HistoryState<T> | null {
    if (!id) return null;
    return this.history[id] ?? null;
  }
}

export default History;
