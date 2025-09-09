import clsx from 'clsx';
import { Tooltip, Button } from 'antd';
import { UnorderedListOutlined } from '@ant-design/icons';
import type { Row as RTRow } from 'react-table';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { useBreakpoint } from '@hooks/use-breakpoint';
import type { CustomColumnInstance, TableRow } from '../types';

type Props = {
  id: string;
  row: RTRow<TableRow>;
  index: number;
  prepareRow: (row: RTRow<TableRow>) => void;
  selectedRowIndices?: number[];
};

const Row = ({ id, row, index, prepareRow, selectedRowIndices }: Props) => {
  const isDesktop = useBreakpoint(1024);

  const { isOver, listeners, transform, attributes, transition, isDragging, setNodeRef } =
    useSortable({ id });

  prepareRow(row);
  const rowProps = row.getRowProps();
  const { key, style: rowStyle, ...restRowProps } = rowProps;

  const combinedStyle = {
    ...rowStyle,
    transition,
    transform:
      transform && (transform.x !== 0 || transform.y !== 0)
        ? CSS.Transform.toString(transform)
        : undefined,
    ...(isDragging && { backgroundColor: '#f0f0f0' }),
    // opacity: isDragging ? 0.5 : 1,
  };

  const isSelected = selectedRowIndices?.includes(index);

  const UtilityCells = (
    <div className='th-utility'>
      {row.cells.map((cell, cellIndex) => {
        const column = cell.column as CustomColumnInstance;
        const isUtility = ['checkbox', 'drag-handle', 'plus', 'delete'].includes(
          column.dataType ?? ''
        );
        if (!isUtility) return null;

        return (
          <div
            {...cell.getCellProps()}
            style={{ width: 28 }}
            key={`cell-${index}-${cellIndex}`}
            {...(column.dataType === 'drag-handle' ? listeners : {})}
            {...(column.dataType === 'drag-handle' ? attributes : {})}
          >
            {cell.render('Cell')}
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      key={key}
      ref={setNodeRef}
      className={clsx('tr', {
        'tr-dragging': isDragging,
        'tr-selected': isSelected,
        'tr-over': isOver && !isDragging,
      })}
      style={combinedStyle}
      {...restRowProps}
    >
      {isDesktop ? (
        UtilityCells
      ) : (
        <Tooltip placement='right' color='#fff' title={UtilityCells}>
          <Button type='text' icon={<UnorderedListOutlined />} className='th-utility' />
        </Tooltip>
      )}

      {row.cells.map((cell, cellIndex) => {
        const column = cell.column as CustomColumnInstance;
        const isUtility = ['checkbox', 'drag-handle', 'plus', 'delete'].includes(
          column.dataType ?? ''
        );
        if (isUtility) return null;

        return (
          <div
            {...cell.getCellProps()}
            className='td w-full'
            key={`cell-${index}-${cellIndex}`}
            style={{
              ...cell.getCellProps().style,
              ...(column.dataType === 'plus' && { marginRight: 8 }),
            }}
          >
            {cell.render('Cell')}
          </div>
        );
      })}
    </div>
  );
};

export default Row;
