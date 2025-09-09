import { App } from 'antd';
import { useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { copyToClipboard } from '@utils';
import { focusChapter } from './utils';
import type { IChapter, IService } from '@api';
import type { AddChapterValues, ChaptersProps } from '../types';

export const useChapterActions = <T extends IChapter | IService>(
  mainItems: ChaptersProps<T>['mainItems'],
  onAddItem: ChaptersProps<T>['onAddItem'],
  onRemove: ChaptersProps<T>['onRemove']
) => {
  const { message } = App.useApp();

  const openAddItem = useCallback(
    (afterId: string | null) => {
      const newId = uuidv4();

      const newChapter: AddChapterValues<T> = {
        id: newId,
        name: '',
        text: '',
      };

      onAddItem(newChapter as T, afterId);
      setTimeout(() => focusChapter(newId), 0);
    },

    [onAddItem]
  );

  const duplicateItem = useCallback(
    async (chapterId: string) => {
      const chapterToCopy = mainItems.find((ch) => ch.id === chapterId);
      if (!chapterToCopy) return;
      const newId = uuidv4();

      const newChapter: AddChapterValues<T> = {
        id: newId,
        name: chapterToCopy.name,
        text: chapterToCopy.text,
      };

      await Promise.resolve(onAddItem(newChapter as T, chapterId));
      setTimeout(() => focusChapter(newId, true), 0);
    },
    [mainItems, onAddItem]
  );

  const copyItem = useCallback(
    (chapterId: string) => {
      const chapter = mainItems.find((ch) => ch.id === chapterId);
      if (!chapter) return;

      const text = `${chapter.name}\n\n${chapter.text}`;

      copyToClipboard(text).then((success) => {
        if (success) {
          message.success('Текст скопирован');
        } else {
          message.error('Не удалось выполнить операцию');
        }
      });
    },
    [mainItems, message]
  );

  const removeItem = useCallback(
    (chapterId: string) => {
      onRemove(chapterId);
    },
    [onRemove]
  );

  return { openAddItem, duplicateItem, copyItem, removeItem };
};
