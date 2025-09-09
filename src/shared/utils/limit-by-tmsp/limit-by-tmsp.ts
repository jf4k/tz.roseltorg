export type IdGetter<T> = (item: T) => string;

export const updateTimestamps = <T>(
  current: Record<string, number>,
  items: T[],
  getId: IdGetter<T>,
  now: number
): Record<string, number> => {
  const next: Record<string, number> = { ...current };
  for (const item of items) {
    const key = getId(item);
    if (next[key] === undefined) {
      next[key] = now;
    }
  }
  return next;
};

export const trimByTimestamp = <T>(
  items: T[],
  getId: IdGetter<T>,
  tmsp: Record<string, number>,
  max: number
): T[] => {
  const copy = [...items];
  copy.sort((a, b) => {
    const av = tmsp[getId(a)] ?? 0;
    const bv = tmsp[getId(b)] ?? 0;
    return av - bv;
  });
  const start = Math.max(0, copy.length - max);
  return copy.slice(start);
};

export const upsertById = <T>(list: T[], item: T, getId: IdGetter<T>): T[] => {
  const key = getId(item);
  const index = list.findIndex((it) => getId(it) === key);
  if (index === -1) {
    return [...list, item];
  }
  const next = [...list];
  next[index] = { ...(list[index] as object), ...(item as object) } as T;
  return next;
};
