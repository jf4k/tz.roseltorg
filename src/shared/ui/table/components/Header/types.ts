import type { HTMLAttributes, Dispatch } from 'react';
import type { ColumnInstance } from 'react-table';
import type { TableAction } from '../../types';

export interface HeaderPropsWithKey extends HTMLAttributes<HTMLDivElement> {
  key?: React.Key;
}

export interface CustomColumnMeta {
  id: string | number;
  created?: boolean;
  label: string;
  dataType: string;
  getResizerProps?: () => HTMLAttributes<HTMLDivElement>;
  getHeaderProps: () => HTMLAttributes<HTMLDivElement>;
}

export interface Column {
  id: string | number;
  created?: boolean;
  label: string;
  dataType: string;
  getResizerProps?: () => HTMLAttributes<HTMLDivElement>;
  getHeaderProps: () => HTMLAttributes<HTMLDivElement>;
}

export interface HeaderProps<T extends object> {
  column: ColumnInstance<T>;
  dispatch?: Dispatch<TableAction>;
  setSortBy?: (sortBy: { id: string | number; desc?: boolean }[]) => void;
}
