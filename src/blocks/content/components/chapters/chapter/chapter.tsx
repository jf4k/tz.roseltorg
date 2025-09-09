import { useMemo } from 'react';
import { Flex } from 'antd';
import clsx from 'clsx';
import DraggableWrapper from '@ui/draggable-wrapper';
import { Title } from './components/title';
import { Description } from './components/description';
import { Promt } from './components/promt';
import { Actions } from './components/actions';
import { useSortable } from '../hooks/use-sortable';
import cl from './styles.module.scss';
import type { IChapter, IService } from '@api';
import type { ChapterProps } from './types';
import useClickOutside from '@hooks/use-click-outside';

export const Chapter = <T extends IChapter | IService>({
  ai,
  item,
  additionalItems,
  actions,
  num,
  services,
}: ChapterProps<T>) => {
  const { node, attributes, listeners, setNodeRef, style } = useSortable(item.id);

  const disabled = !!ai.pending;

  const title = useMemo(() => {
    return ai.pending?.baseName || item.name;
  }, [ai.pending, item.name]);

  const description = useMemo(() => {
    return ai.pending?.baseDesc || item.text;
  }, [ai.pending, item.text]);

  useClickOutside(node, () => ai.pending && ai.toggle());

  return (
    <DraggableWrapper ref={setNodeRef} style={style} data-chapter-id={item.id}>
      <Flex
        gap={6}
        vertical
        aria-disabled={true}
        data-item-id={item.id}
        flex={1}
        className={clsx(
          'w-full relative',
          cl['container'],
          ai.pending ? cl['popup-visible'] + ' ignore-click-outside' : '',
          !item.text?.length ? cl['empty'] : ''
        )}
      >
        <Title
          title={title}
          num={num}
          services={services}
          additionalItems={additionalItems}
          className={cl['chapter-title-block']}
          disabled={disabled}
          onNameChange={(val) => actions.onChange('name', val)}
          onSelectItem={(item) => {
            actions.onSelectItem?.({ id: item.id, name: item.name, text: item.text });
          }}
        >
          <Actions
            services={services}
            className={cl.actions}
            onAdd={actions.onAdd}
            onCopy={actions.onCopy}
            onRemove={actions.onRemove}
            onDuplicate={actions.onDuplicate}
            onToggleAi={ai.toggle}
            isDragging={false}
            dragListeners={listeners}
            dragAttributes={attributes}
          />
        </Title>

        <Description
          id={item.id}
          num={num}
          disabled={disabled}
          desc={description}
          newDesc={ai.pending?.newDesc}
          onChange={(val) => actions.onChange('text', val)}
          setPendingDesc={(val) => ai.setPendingDesc?.(val)}
        />
      </Flex>

      {ai.pending && (
        <Promt
          explanation={ai.pending?.explanation}
          modification={ai.pending?.modification}
          disabled={ai.disabled}
          onApply={ai.applyEdit}
          onConfirm={() => ai.confirm(false)}
          onCancel={() => ai.cancel(true)}
          className='ignore-click-outside'
        />
      )}
    </DraggableWrapper>
  );
};
