import { useCallback } from 'react';
import { Flex } from 'antd';
import { Chapters } from '../components/chapters';
import type { IChapter } from '@api';
import type { ReducerAction } from '../reducer';

type Props = {
  mainData: IChapter[];
  additionalData: IChapter[];
  dispatch: React.Dispatch<ReducerAction>;
};

export function ChaptersContainer({ mainData = [], additionalData = [], dispatch }: Props) {
  // Выбор другой главы
  const handleSelectChapter = useCallback(
    (id: string, chapterData: IChapter) => {
      dispatch({ type: 'replace_chapter', payload: { id, newChapter: chapterData } });
    },
    [dispatch]
  );

  const handleDragChapter = useCallback(
    (fromIndex: number, toIndex: number) => {
      const updated = [...mainData];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      dispatch({ type: 'reorder_chapters', payload: { chapters: updated } });
    },
    [mainData, dispatch]
  );

  const handleChapterRemove = useCallback(
    (id: string) => {
      dispatch({ type: 'remove_chapter', payload: { id } });
    },
    [dispatch]
  );

  const handleChapterChange = useCallback(
    (id: string, key: keyof IChapter, value: string | number) => {
      dispatch({ type: 'update_chapter', payload: { id, key, value } });
    },
    [dispatch]
  );

  const handleAddChapter = useCallback(
    (chapter: IChapter, afterId: string | null) => {
      const updated = [...mainData];
      if (afterId === null) {
        updated.unshift(chapter);
      } else {
        const idx = updated.findIndex((ch) => ch.id === afterId);
        if (idx !== -1) updated.splice(idx + 1, 0, chapter);
        else updated.push(chapter);
      }
      dispatch({ type: 'reorder_chapters', payload: { chapters: updated } });
    },
    [mainData, dispatch]
  );

  return (
    <Flex vertical gap={22} style={{ width: '100%' }}>
      <Chapters<IChapter>
        mainItems={mainData}
        additionalItems={additionalData}
        onDrag={handleDragChapter}
        onAddItem={handleAddChapter}
        onRemove={handleChapterRemove}
        onChange={handleChapterChange}
        onSelectItem={handleSelectChapter}
      />
    </Flex>
  );
}
