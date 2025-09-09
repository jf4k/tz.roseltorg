import React, { useMemo } from 'react';
import { Popover, Menu, type MenuProps } from 'antd';
import useClickOutside from '@hooks/use-click-outside';
import type { IChapter, IService } from '@api';

type Props<T extends IChapter | IService> = {
  open?: boolean;
  services?: boolean;
  children: React.ReactNode;
  additionalItems: T[];
  onSelect: (item: T) => void;
  setOpen?: (v: boolean) => void;
  title?: string;
};

// todo - фокус, переключение, обработка нажатий
function Additionals<T extends IChapter | IService>({
  open,
  children,
  additionalItems: additionalItemsProp,
  services,
  onSelect,
  setOpen,
}: Props<T>) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const title = services ? 'Новая характеристика' : 'Новая глава';

  useClickOutside(containerRef, () => {
    if (open && setOpen) setOpen(false);
  });

  const additionalItems: MenuProps['items'] = useMemo(() => {
    return additionalItemsProp
      .filter((item) => item.name || item.text)
      .map((item) => ({
        key: item.id || item.name,
        label: item.name,
        onClick: () => onSelect(item),
      }));
  }, [additionalItemsProp, onSelect]);

  if (!additionalItems.length) return children;

  return (
    <Popover
      content={
        <Menu
          items={[{ type: 'group', label: title, children: additionalItems }]}
          selectable={false}
        />
      }
      styles={{ body: { maxWidth: 330, maxHeight: 500, overflowY: 'auto' } }}
      open={open}
      placement='topLeft'
      arrow={false}
      getPopupContainer={() => containerRef.current || document.body}
    >
      <div ref={containerRef} className='w-full'>
        {children}
      </div>
    </Popover>
  );
}

export default Additionals;
