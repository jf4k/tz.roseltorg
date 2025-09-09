import { useMemo } from 'react';
import * as rt from 'react-table';

import type { TableAction, TableRow } from './types';
import Cell from './components/Cell/cell';
import Header from './components/Header/header';

// Расширенный тип с поддержкой опций хуков
type ExtendedTableOptions = rt.TableOptions<TableRow> &
  rt.UseSortByOptions<TableRow> &
  rt.UseFiltersOptions<TableRow> &
  rt.UseRowStateOptions<TableRow>;

export const useTable = ({
  columns,
  data,
  dispatch: dispatch,
  skipReset,
  selectedRowIndices,
}: {
  columns: rt.Column<TableRow>[];
  data: TableRow[];
  dispatch: React.Dispatch<TableAction>;
  skipReset?: boolean;
  selectedRowIndices?: number[];
}) => {
  const defaultColumn = useMemo(
    () => ({
      minWidth: 40,
      Cell,
      Header: (props: rt.HeaderProps<TableRow>) => <Header {...props} dispatch={dispatch} />,
      sortType: 'alphanumericFalsyLast',
    }),
    [dispatch]
  );

  const sortTypes = useMemo(
    () => ({
      alphanumericFalsyLast: (
        rowA: rt.Row<TableRow>,
        rowB: rt.Row<TableRow>,
        columnId: string,
        desc?: boolean
      ) => {
        const valA = rowA.values[columnId];
        const valB = rowB.values[columnId];

        if (!valA && !valB) return 0;
        if (!valA) return desc ? -1 : 1;
        if (!valB) return desc ? 1 : -1;

        if (typeof valA === 'string' && typeof valB === 'string') {
          return valA.localeCompare(valB);
        }

        if (typeof valA === 'number' && typeof valB === 'number') {
          return valA - valB;
        }

        return String(valA).localeCompare(String(valB));
      },
    }),
    []
  );

  const columnsWithSelection = useMemo(
    () =>
      columns.map((col) => ({
        ...col,
        Cell: (props: rt.CellProps<TableRow>) => (
          <Cell {...props} dispatch={dispatch} selectedRowIndices={selectedRowIndices} />
        ),
      })),
    [columns, dispatch, selectedRowIndices]
  );

  const options: ExtendedTableOptions = {
    columns: columnsWithSelection,
    data,
    defaultColumn,
    autoResetSortBy: !skipReset,
    autoResetFilters: !skipReset,
    autoResetRowState: !skipReset,
    sortTypes,
  };

  return rt.useTable(options, rt.useBlockLayout, rt.useResizeColumns, rt.useSortBy);
};
