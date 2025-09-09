import { useCallback } from 'react';
import cn from 'classnames';
import type { IContent, ISpecification } from '@api';
import { CharacteristicsContainer } from './containers/characteristics-container';
import { ChaptersContainer } from './containers/chapters-container';
import { Specification } from './components/specification';
import { Indicator } from './components/indicator';
import { reducer, type ReducerAction } from './reducer';

type Props = {
  content: IContent;
  onChange: (content: IContent) => void;
  className?: string;
  children?: React.ReactNode;
};

const Content = ({ content, onChange, children, className }: Props) => {
  const dispatch = useCallback(
    (action: ReducerAction) => {
      const newContent = reducer({ state: content, action });
      if (JSON.stringify(newContent) === JSON.stringify(content)) return; // todo - fix
      return onChange(newContent);
    },
    [content, onChange]
  );

  const handleChapterRemove = useCallback(
    (id: string) => dispatch({ type: 'remove_chapter', payload: { id } }),
    [dispatch]
  );

  const handleSpecificationChange = useCallback(
    (items: ISpecification['items']) =>
      dispatch({ type: 'update_specification_items', payload: items }),
    [dispatch]
  );

  return (
    <div
      className={cn(
        'relative w-full mx-auto mb-40 flex flex-col items-center max-w-[var(--max-width-content)] gap-4 px-3.5 pt-0 fade-in scrollbar-hidden',
        className
      )}
    >
      <CharacteristicsContainer characteristics={content.characteristics} dispatch={dispatch} />

      <ChaptersContainer
        mainData={content.main_chapters}
        additionalData={content.additional_chapters}
        dispatch={dispatch}
      />

      <div data-specification className='p-4.5 max-w-full'>
        <Specification
          productType={content.product_type}
          specification={content.specification}
          onItemsChange={handleSpecificationChange}
        />
      </div>

      <Indicator
        chapters={content.main_chapters}
        characteristics={content.characteristics}
        hasSpecification={content.specification.items.length > 0}
        onRemoveChapter={handleChapterRemove}
      />

      {children}
    </div>
  );
};

export default Content;
