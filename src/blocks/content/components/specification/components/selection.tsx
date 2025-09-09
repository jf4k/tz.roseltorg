import type { ISpecificationItem } from '@api';
import React, { createContext, useContext } from 'react';

export type CellRef = { rowIndex: number; columnId: keyof ISpecificationItem };

export type SelectionCtx = {
  selected: CellRef[];
  setSelected: React.Dispatch<React.SetStateAction<CellRef[]>>;
  updateSelectedCells: (value: string, replace?: boolean) => void;
};

export const SelectionContext = createContext<SelectionCtx | null>(null);

export const useSelection = () => {
  const ctx = useContext(SelectionContext);
  if (!ctx) throw new Error('useSelection must be used within SelectionProvider');
  return ctx;
};

export const SelectionProvider: React.FC<{ value: SelectionCtx; children: React.ReactNode }> = ({
  value,
  children,
}) => {
  return <SelectionContext.Provider value={value}>{children}</SelectionContext.Provider>;
};
