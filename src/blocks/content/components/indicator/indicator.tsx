import { useState } from 'react';
import { Flex, Popover, Menu, type MenuProps } from 'antd';
import { Trash2 } from 'lucide-react';
import type { IChapter, ICharacteristic } from '@api';
import clsx from 'clsx';
import { useIndicator } from './use-indicator';

export type ContentItem = {
  id: string;
  name: string;
  type: 'chapter' | 'characteristic' | 'specification' | 'service';
  selector: string;
};

type Props = {
  chapters: IChapter[];
  characteristics: ICharacteristic[];
  hasSpecification?: boolean;
  onRemoveChapter: (chapterId: string) => void;
};

export const Indicator = ({
  chapters,
  characteristics,
  hasSpecification = false,
  onRemoveChapter,
}: Props) => {
  // Формируем данные в одном месте
  const characteristicItems: ContentItem[] = characteristics.map((ch) => ({
    id: ch.item_id,
    name: ch.item_name || '',
    type: 'characteristic',
    selector: `[data-table-id="${ch.item_id}"]`,
  }));

  const chapterItems: ContentItem[] = chapters.map((ch) => ({
    id: ch.id,
    name: ch.name,
    type: 'chapter',
    selector: `[data-item-id="${ch.id}"]`,
  }));

  const specificationItem: ContentItem | null = hasSpecification
    ? {
        id: 'specification',
        name: 'Спецификация',
        type: 'specification',
        selector: '[data-specification]',
      }
    : null;

  const allItems = [...characteristicItems, ...chapterItems];
  if (specificationItem) allItems.push(specificationItem);

  const { activeItem, scrollToItem } = useIndicator(allItems);
  const [open, setOpen] = useState(false);

  if (!allItems.length) return null;

  const renderMenu = () => {
    const menuItems: MenuProps['items'] = [];

    if (characteristicItems.length > 0) {
      menuItems.push({
        type: 'group' as const,
        label: 'Характеристики',
        children: characteristicItems.map((item) => ({
          key: item.id,
          label: item.name,
        })),
      });
    }

    if (chapterItems.length > 0) {
      menuItems.push({
        type: 'group' as const,
        label: 'Главы',
        children: chapterItems.map((item) => ({
          key: item.id,
          label: item.name || 'Без названия',
          extra: (
            <Trash2
              size={15}
              className='shrink-0 hover:opacity-70 transition-opacity'
              onClick={(e) => {
                e.stopPropagation();
                onRemoveChapter(item.id);
              }}
            />
          ),
        })),
      });
    }

    if (specificationItem) {
      menuItems.push({
        key: specificationItem.id,
        label: specificationItem.name,
      });
    }

    return (
      <Menu
        rootClassName='text-sm'
        selectedKeys={activeItem ? [activeItem] : []}
        items={menuItems}
        onClick={({ key }) => {
          scrollToItem(key);
          setOpen(false);
        }}
        selectable={false}
        className='max-h-[50vh] max-w-80 overflow-y-auto'
      />
    );
  };

  const renderLines = () => (
    <Flex
      vertical
      className='fixed right-2 top-43% -translate-y-1/2 z-100 items-end justify-center gap-4 p-7'
      align='center'
    >
      {allItems.map((item) => (
        <div
          key={item.id}
          className={clsx(
            'w-4.5 h-0.5 rounded-sm transition-all duration-100 cursor-pointer bg-[var(--color-border-2)]',
            { 'bg-[var(--color-text)]': activeItem === item.id }
          )}
          onClick={() => scrollToItem(item.id)}
          title={item.name}
        />
      ))}
    </Flex>
  );

  return (
    <Popover
      content={renderMenu()}
      trigger='hover'
      open={open}
      // open
      onOpenChange={setOpen}
      placement='left'
      align={{ offset: [0, 0] }}
    >
      {renderLines()}
    </Popover>
  );
};

export default Indicator;
