import React, { useRef } from 'react';
import { Menu, Popover, Tooltip } from 'antd';
import cn from 'classnames';
import { Clipboard, GripVertical, Layers2, Plus, Sparkles, Trash2 } from 'lucide-react';
import type { DraggableSyntheticListeners, DraggableAttributes } from '@dnd-kit/core';
import { useToggle } from '@toggles';

type Props = {
  onAdd?: () => void;
  onDrag?: () => void;
  onCopy?: () => void;
  onRemove?: () => void;
  onToggleAi: () => void;
  onDuplicate?: () => void;
  services: boolean;
  isDragging: boolean;
  dragListeners?: DraggableSyntheticListeners;
  dragAttributes?: DraggableAttributes;
  className?: string;
};

export const Actions = ({
  onAdd,
  onCopy,
  onRemove,
  onToggleAi,
  onDuplicate,
  services,
  isDragging,
  dragListeners,
  dragAttributes,
  className,
}: Props) => {
  const dragMenuRef = useRef<HTMLDivElement>(null);
  const addTitle = services ? 'Добавить характеристику' : 'Добавить главу';

  const [open, setOpen] = React.useState(false);

  const chapterDelete = useToggle('chapter_delete') || services;

  const handleAction = (action?: () => void) => {
    return () => {
      action?.();
      setOpen(false);
    };
  };

  const menuItems = [
    {
      key: 'duplicate',
      label: 'Дублировать',
      icon: <Layers2 size={16} />,
      onClick: handleAction(onDuplicate),
    },
    {
      key: 'copy',
      label: 'Копировать',
      icon: <Clipboard size={16} />,
      onClick: handleAction(onCopy),
    },
    {
      key: 'remove',
      label: 'Удалить',
      icon: <Trash2 size={17} />,
      onClick: handleAction(onRemove),
    },
  ];

  const add = (
    <Tooltip title={addTitle}>
      <Plus onClick={onAdd} size={21} color='gray' cursor='pointer' />
    </Tooltip>
  );

  const remove = chapterDelete && (
    <Tooltip title='Удалить'>
      <Trash2 onClick={onRemove} size={18} color='gray' cursor='pointer' />
    </Tooltip>
  );

  const assistant = (
    <Tooltip title='Редактировать с ИИ'>
      <Sparkles size={19} color='gray' cursor='pointer' onClick={onToggleAi} />
    </Tooltip>
  );

  const drag = (
    <Tooltip title={!isDragging ? 'Удерживайте для перетаскивания' : ''} mouseEnterDelay={1.5}>
      <Popover
        trigger='click'
        placement='left'
        open={open}
        onOpenChange={setOpen}
        content={<Menu items={menuItems} selectable={false} />}
      >
        <div
          ref={dragMenuRef}
          {...dragAttributes}
          {...dragListeners}
          style={{ display: 'inline-flex' }}
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical size={18} color='gray' cursor='pointer' />
        </div>
      </Popover>
    </Tooltip>
  );

  const actions = services ? [drag, remove, add] : [remove, add, assistant, drag];

  return (
    <div className={cn('flex items-center gap-3', className)}>
      {actions.map((action) => action)}
    </div>
  );
};

export default Actions;
