import { Flex } from 'antd';
import clsx from 'clsx';
import { useSelection } from './selection';
import type { Cell } from 'react-table';
import type { HeaderGroup, TableInstance, Row } from 'react-table';
import cl from '../styles.module.scss';

interface CustomHeaderGroup<D extends object> extends HeaderGroup<D> {
  className?: string;
}

interface Props<D extends object> {
  getTableProps: TableInstance<D>['getTableProps'];
  headerGroups: CustomHeaderGroup<D>[];
  getTableBodyProps: TableInstance<D>['getTableBodyProps'];
  rows: Row<D>[];
  prepareRow: TableInstance<D>['prepareRow'];
}

export const Table = <D extends object>({
  rows,
  headerGroups,
  prepareRow,
  getTableProps,
  getTableBodyProps,
}: Props<D>) => {
  const tableProps = getTableProps();

  const { selected: selectedCells } = useSelection();

  return (
    <Flex justify='flex-end'>
      <div className={cl['table-wrapper']} {...tableProps}>
        <div className={cl['spec-header']}>
          {headerGroups.map((headerGroup, index) => {
            const { key, ...hgProps } = headerGroup.getHeaderGroupProps();
            return (
              <div {...hgProps} className={cl['spec-header-row']} key={key ?? index}>
                {headerGroup.headers.map((column: CustomHeaderGroup<D>) => {
                  const {
                    className: headerClassName,
                    key: colKey,
                    ...headerProps
                  } = column.getHeaderProps();
                  return (
                    <div
                      className={clsx(cl['th'], headerClassName, column.className)}
                      {...headerProps}
                      key={colKey ?? column.id}
                    >
                      {column.render('Header')}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className={cl['spec-body']} {...getTableBodyProps()}>
          {rows.map((row: Row<D>) => {
            prepareRow(row);
            const { key: rowKey, ...rowProps } = row.getRowProps();
            return (
              <div {...rowProps} className={cl['spec-row']} key={rowKey ?? row.id}>
                {row.cells.map((cell: Cell<D>, index) => {
                  const { key: cellKey, ...cellProps } = cell.getCellProps();

                  const isSelected = selectedCells.some(
                    (c) => c.rowIndex === row.index && c.columnId === cell.column.id
                  );

                  return (
                    <div
                      className={clsx(cl['td'], { [cl['selected']]: isSelected })}
                      {...cellProps}
                      key={cellKey ?? `${index}`}
                    >
                      {cell.render('Cell')}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </Flex>
  );
};

export default Table;
