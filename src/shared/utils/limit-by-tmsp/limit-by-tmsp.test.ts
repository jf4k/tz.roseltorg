import { describe, it, expect, beforeEach, vi } from 'vitest';
import { trimByTimestamp, updateTimestamps, upsertById } from './limit-by-tmsp';

type Item = { id: string; v?: number };

describe('limitByTmsp utils', () => {
  const getId = (i: Item) => i.id;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-01-01T00:00:00Z'));
  });

  it('updateTimestamps sets tmsp only for new ids', () => {
    const tmsp = { a: 1 } as Record<string, number>;
    const items: Item[] = [{ id: 'a' }, { id: 'b' }];
    const res = updateTimestamps(tmsp, items, getId, 100);
    expect(res.a).toBe(1);
    expect(res.b).toBe(100);
  });

  it('trimByTimestamp keeps latest N by tmsp', () => {
    const items: Item[] = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
    const tmsp = { a: 1, b: 2, c: 3 } as Record<string, number>;
    const res = trimByTimestamp(items, getId, tmsp, 2);
    expect(res.map((i) => i.id)).toEqual(['b', 'c']);
  });

  it('upsertById replaces existing and appends new', () => {
    const list: Item[] = [{ id: 'a', v: 1 }];
    const replaced = upsertById(list, { id: 'a', v: 2 }, getId);
    expect(replaced).toEqual([{ id: 'a', v: 2 }]);
    const appended = upsertById(replaced, { id: 'b', v: 3 }, getId);
    expect(appended).toEqual([
      { id: 'a', v: 2 },
      { id: 'b', v: 3 },
    ]);
  });
});
