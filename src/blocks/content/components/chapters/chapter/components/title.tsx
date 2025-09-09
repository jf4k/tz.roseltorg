import { useState } from 'react';
import { Flex } from 'antd';
import EditableTag from '@ui/editable-tag';
import Additionals from './additionals';
import type { IChapter, IService } from '@api';

interface Props<T extends IChapter | IService> {
  title: string;
  num?: number;
  services?: boolean;
  additionalItems: T[];
  disabled?: boolean;
  onNameChange: (val: string) => void;
  onSelectItem: (item: T) => void;
  className?: string;
  children: React.ReactNode;
}

export const Title = <T extends IChapter | IService>({
  title,
  num,
  services,
  additionalItems,
  disabled,
  onNameChange,
  onSelectItem,
  className,
  children,
}: Props<T>) => {
  const [openTitlePopover, setOpenTitlePopover] = useState(false);
  const styles = {
    minWidth: services ? '21px' : '24px',
    fontSize: services ? '21px' : '24px',
    fontWeight: 600,
    lineHeight: 1.2,
  };

  return (
    <Flex align='flex-start' className={className}>
      <Additionals
        open={openTitlePopover}
        additionalItems={additionalItems}
        services={services}
        onSelect={(dopChapter) => onSelectItem(dopChapter)}
      >
        <EditableTag
          num={num}
          readOnly={disabled}
          html={title}
          defaultStyle={styles}
          className={'chapter-name'}
          onChange={onNameChange}
          onFocus={() => setOpenTitlePopover(true)}
          onInputStart={() => setOpenTitlePopover(false)}
          onBlur={() => setTimeout(() => setOpenTitlePopover(false), 200)}
          enterMovesFocus
        />
      </Additionals>

      {children}
    </Flex>
  );
};
