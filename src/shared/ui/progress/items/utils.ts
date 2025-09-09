import type { ProgressItem } from './types';

type ProgressItemWithAt = Omit<ProgressItem, 'at'> & { at: number };

const getState = (index: number, activeIndex: number, progress: number): ProgressItem['state'] => {
  if (progress >= 100) return 'completed';
  if (index < activeIndex) return 'completed';
  if (index === activeIndex) return 'active';
  return 'pending';
};

const getActiveIndex = (items: ProgressItemWithAt[], progress: number) => {
  let activeIndex = items.length - 1;

  for (let i = items.length - 1; i >= 0; i--) {
    if (progress >= items[i].at) {
      activeIndex = i;
      break;
    }
  }

  return activeIndex;
};

export const updateStates = (items: ProgressItemWithAt[], progress: number = 0) => {
  const activeIndex = getActiveIndex(items, progress);

  return items.map((item, index) => ({
    ...item,
    state: item.state ?? getState(index, activeIndex, progress),
  }));
};

export const sortItems = (items: ProgressItem[]): ProgressItemWithAt[] => {
  const random = (min: number, max: number) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  };

  const getAt = (at: ProgressItem['at']): number => {
    if (typeof at === 'number') return at;
    return random(at[0], at[1]);
  };

  return items.map((item) => ({ ...item, at: getAt(item.at) })).sort((a, b) => a.at - b.at);
};
