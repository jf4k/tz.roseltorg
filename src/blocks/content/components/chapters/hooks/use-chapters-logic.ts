import type { IChapter, IService } from '@api';
import { useChapterActions } from './use-chapter-actions';
import { useChapterAiEdit } from './use-chapter-ai-edit';
import { useChapterDnD } from './use-chapter-dnd';
import type { ChaptersProps } from '../types';

export const useChaptersLogic = <T extends IChapter | IService>(props: ChaptersProps<T>) => {
  const { mainItems, onAddItem, onRemove, onChange, onDrag } = props;

  const actions = useChapterActions(mainItems, onAddItem, onRemove);
  const aiEdit = useChapterAiEdit(mainItems, onChange);
  const dnd = useChapterDnD(mainItems, onDrag);

  return { ...actions, ...aiEdit, ...dnd };
};
