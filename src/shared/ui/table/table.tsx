import { useCallback, useState, useMemo } from 'react';
import clsx from 'clsx';
import { Button } from 'antd';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove } from '@dnd-kit/sortable';
import { Plus } from 'lucide-react';
import { useTable } from './use-table';
import { isTableResizing } from './utils';
import type { CustomColumnInstance } from './types';
import Row from './components/row';
import type { TableAction, TableState } from './types';
import reducer from './reducer';

type Props = TableState & {
  onChange?: (state: TableState) => void;
  addButton?: boolean | string;
};

export const Table = ({
  mainRows,
  dopRows,
  columns,
  skipReset,
  selectedRowIndices,
  onChange,
  addButton,
}: Props) => {
  // Локальное состояние таблицы
  const [tableState, setTableState] = useState<TableState>(() => ({
    columns,
    mainRows,
    dopRows,
    skipReset: skipReset || false,
    selectedRowIndices: selectedRowIndices || [],
  }));

  // Синхронизируем локальное состояние при изменении пропсов
  useMemo(() => {
    setTableState((prev) => ({
      ...prev,
      mainRows,
      dopRows,
    }));
  }, [mainRows, dopRows]);

  // Обработчик действий таблицы
  const handleAction = useCallback(
    (action: TableAction) => {
      console.log('action', action);
      setTableState((prev) => {
        const newState = reducer(prev, action);
        onChange?.(newState);
        return newState;
      });
    },
    [onChange]
  );

  const { rows, headerGroups, prepareRow, getTableProps, getTableBodyProps } = useTable({
    dispatch: handleAction,
    data: tableState.mainRows,
    columns: tableState.columns,
    skipReset: tableState.skipReset,
    selectedRowIndices: tableState.selectedRowIndices,
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 1,
      },
    }),
    useSensor(KeyboardSensor)
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = rows.findIndex((row) => row.id === active.id);
    const newIndex = rows.findIndex((row) => row.id === over.id);

    if (oldIndex !== -1 && newIndex !== -1) {
      const newData = arrayMove(tableState.mainRows, oldIndex, newIndex);
      handleAction({ type: 'update_data', data: newData });
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
      <div className='flex flex-col gap-4 items-start'>
        <div
          {...getTableProps()}
          className={clsx('table', isTableResizing(headerGroups) && 'noselect')}
        >
          {headerGroups.map((headerGroup, groupIndex) => (
            <div
              {...headerGroup.getHeaderGroupProps()}
              className='tr'
              key={`header-group-${groupIndex}`}
            >
              {headerGroup.headers.map((column, columnIndex) => {
                const customColumn = column as CustomColumnInstance;
                return (
                  <div
                    {...column.getHeaderProps()}
                    className={clsx(customColumn.className)}
                    key={`column-${groupIndex}-${columnIndex}`}
                    style={{ width: '100%' }}
                  >
                    {column.render('Header')}
                  </div>
                );
              })}
            </div>
          ))}

          <div {...getTableBodyProps()} className='rowgroup'>
            <SortableContext
              items={rows.map((row) => row.id)}
              strategy={verticalListSortingStrategy}
            >
              {rows.map((row, index) => (
                <Row
                  key={row.id}
                  id={row.id}
                  row={row}
                  index={index}
                  prepareRow={prepareRow}
                  selectedRowIndices={tableState.selectedRowIndices}
                />
              ))}
            </SortableContext>
          </div>
        </div>
        {(!rows.length || addButton) && (
          <Button
            variant='outlined'
            onClick={() => handleAction({ type: 'insert_row' })}
            icon={<Plus />}
            // style={{ marginTop: 10 }}
          >
            {typeof addButton === 'string' ? addButton : 'Добавить строку'}
          </Button>
        )}
      </div>
    </DndContext>
  );
};

export default Table;
