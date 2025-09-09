import { useSortable as useDnDSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export const useSortable = (id: string) => {
  const { attributes, listeners, transform, transition, isDragging, setNodeRef, node } =
    useDnDSortable({
      id,
    });

  const style: React.CSSProperties = {
    transform: CSS.Translate.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    backgroundColor: isDragging ? '#f0f0f0' : 'transparent',
    position: 'relative',
  };

  return { attributes, listeners, isDragging, setNodeRef, style, node };
};
