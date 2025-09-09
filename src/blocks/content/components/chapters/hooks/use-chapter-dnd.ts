import { useCallback } from 'react';
import type { ChaptersProps } from '../types';
import type { DragEndEvent } from '@dnd-kit/core';

export const useChapterDnD = (
  mainItems: ChaptersProps['mainItems'],
  onDrag: ChaptersProps['onDrag']
) => {
  const dragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (over && active.id !== over.id) {
        const oldIndex = mainItems.findIndex((ch) => ch.id === active.id);
        const newIndex = mainItems.findIndex((ch) => ch.id === over.id);
        if (oldIndex !== -1 && newIndex !== -1) onDrag(oldIndex, newIndex);
      }
    },
    [mainItems, onDrag]
  );

  return { dragEnd };
};
