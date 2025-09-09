import type { IChapter, IService } from '@api';
import type { AiPending } from '../types';

export interface ChapterAiProps {
  pending?: AiPending;
  disabled: boolean;
  toggle: () => void;
  confirm: (notify?: boolean) => void;
  cancel: (close: boolean) => void;
  applyEdit: (promt: string) => void;
  setPendingDesc: (desc: string) => void;
}

export interface ChapterActionsProps<T extends IChapter | IService> {
  onAdd: () => void;
  onCopy: () => void;
  onRemove: () => void;
  onDuplicate: () => void;
  onChange: (key: keyof T, val: string | number) => void;
  onSelectItem?: (itemData: Pick<T, 'id' | 'name' | 'text'>) => void;
}

export interface ChapterProps<T extends IChapter | IService> {
  item: T;
  services: boolean;
  additionalItems: T[];
  ai: ChapterAiProps;
  actions: ChapterActionsProps<T>;
  num?: number;
}
