import type { IChapter, IService } from '@api';

export type AddChapterValues<T extends IChapter | IService> = Pick<T, 'id' | 'name' | 'text'>;

export interface AiPending {
  id: string;
  explanation?: string;
  baseName?: string;
  baseDesc?: string;
  newName?: string;
  newDesc?: string;
  pendingName?: string;
  pendingDesc?: string;
  modification?: boolean;
}

export interface ChaptersProps<T extends IChapter | IService = IChapter | IService> {
  mainItems: T[];
  additionalItems: T[];
  services?: boolean;
  onSelectItem: (id: string, data: Pick<T, 'id' | 'name' | 'text'>) => void;

  onAddItem: (values: T, afterId: string | null) => void;
  onRemove: (id: string) => void;
  onDrag: (fromIndex: number, toIndex: number) => void;
  onChange: (id: string, key: keyof T, value: string | number) => void;

  onApplyEditAi?: (id: string, suggestion: string, type: string) => Promise<void>;
}
