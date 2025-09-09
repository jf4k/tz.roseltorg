import React, { type Dispatch } from 'react';
import { usePopper } from 'react-popper';
import type { TableAction } from '../../../types';

export interface MenuProps {
  label: string;
  dataType: string;
  columnId: string | number;
  setSortBy: (sortBy: { id: string | number; desc?: boolean }[]) => void;
  popper: ReturnType<typeof usePopper>;
  popperRef: React.Ref<HTMLDivElement>;
  dispatch: Dispatch<TableAction>;
  setShowMenu: (value: boolean) => void;
  children?: React.ReactNode;
}

export interface MenuButton {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}
