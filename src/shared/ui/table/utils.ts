import type { HeaderGroup, ColumnInstance } from 'react-table';
import type { TableRow } from './types';

export function isTableResizing(headerGroups: HeaderGroup<TableRow>[]): boolean {
  return headerGroups.some((group) =>
    group.headers.some(
      (col) => (col as ColumnInstance<object> & { isResizing?: boolean }).isResizing
    )
  );
}
