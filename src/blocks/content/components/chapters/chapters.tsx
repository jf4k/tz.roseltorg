import { Button } from 'antd';
import { Plus } from 'lucide-react';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import type { IChapter, IService } from '@api';
import { Chapter } from './chapter';
import { useChaptersLogic } from './hooks/use-chapters-logic';
import type { ChaptersProps } from './types';
import './style.scss';

export function Chapters<T extends IChapter | IService>(props: ChaptersProps<T>) {
  const {
    pending,
    disabled,
    editAi,
    dragEnd,
    cancelAi,
    confirmAi,
    copyItem,
    removeItem,
    openAddItem,
    duplicateItem,
    setPendingDesc,
    toggleAi,
  } = useChaptersLogic(props);

  const services = !!props.services;

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  return (
    <>
      {!props.mainItems?.length && (
        <Button
          type='default'
          className='w-fit mx-4'
          icon={<Plus />}
          onClick={() => openAddItem(null)}
        >
          {services ? 'Добавить характеристику' : 'Добавить главу'}
        </Button>
      )}

      <DndContext sensors={sensors} onDragEnd={dragEnd} collisionDetection={closestCenter}>
        <SortableContext
          items={props.mainItems.map((item) => item.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className={`flex flex-col w-full ${!services && 'chapters-numbered'}`}>
            {props.mainItems.map((item, idx) => (
              <Chapter
                key={item.id}
                services={services}
                item={item}
                additionalItems={props.additionalItems}
                num={idx + 1}
                ai={{
                  pending: pending.id === item.id ? pending : undefined,
                  disabled,
                  toggle: () => toggleAi(item.id),
                  cancel: cancelAi,
                  confirm: confirmAi,
                  applyEdit: (promt) =>
                    editAi(item.id, { name: item.name, description: item.text, promt }),
                  setPendingDesc,
                }}
                actions={{
                  onCopy: () => copyItem(item.id),
                  onAdd: () => openAddItem(item.id),
                  onRemove: () => removeItem(item.id),
                  onDuplicate: () => duplicateItem(item.id),
                  onChange: (key, val) => props.onChange(item.id, key, val),
                  onSelectItem: props.onSelectItem
                    ? (itemData) => {
                        props.onSelectItem(item.id, itemData);
                      }
                    : undefined,
                }}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </>
  );
}

export default Chapters;
