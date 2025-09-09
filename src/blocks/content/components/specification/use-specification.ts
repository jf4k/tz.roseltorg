import { useCallback, useState } from 'react';
import type { ISpecificationItem } from '@api';
import type { CellRef } from './components/selection';

export function useSpecification(
  items: ISpecificationItem[],
  onItemsChange?: (items: ISpecificationItem[]) => void
) {
  const [selectedCells, setSelectedCells] = useState<CellRef[]>([]);

  // Создание пустую строку спецификации (можно на основе существующей)
  const createEmptyItem = useCallback(
    (baseItem?: ISpecificationItem): ISpecificationItem => ({
      item_name: baseItem?.item_name || '',
      quantity: baseItem?.quantity || '',
      price: baseItem?.price || '',
      delivery_deadline: baseItem?.delivery_deadline || '',
      address: baseItem?.address || '',
    }),
    []
  );

  // Обновление значение в конкретной ячейке
  const updateCell = useCallback(
    <K extends keyof ISpecificationItem>(
      rowIndex: number,
      columnId: K,
      value: ISpecificationItem[K]
    ) => {
      const updated = [...items];
      const trim = value?.trim() || '';
      updated[rowIndex] = { ...updated[rowIndex], [columnId]: trim };
      onItemsChange?.(updated);
    },
    [items, onItemsChange]
  );

  // Обновление значение во всех выделенных ячейках
  const updateSelectedCells = useCallback(
    (value: string, replace: boolean = false) => {
      if (!selectedCells.length) return;
      const updated = [...items];
      selectedCells.forEach(({ rowIndex, columnId }) => {
        const trim = value?.trim() || '';
        const currentValue = String(updated[rowIndex]?.[columnId] ?? '');
        updated[rowIndex] = {
          ...updated[rowIndex],
          [columnId]: replace ? trim : currentValue + trim,
        };
      });
      onItemsChange?.(updated);
    },
    [items, selectedCells, onItemsChange]
  );

  // Вставка новую строку после указанной
  const handleAddRow = useCallback(
    (index: number) => {
      const newItem = createEmptyItem(items[index]);
      const updated = [...items];
      updated.splice(index + 1, 0, newItem);
      onItemsChange?.(updated);
    },
    [items, onItemsChange, createEmptyItem]
  );

  // Удаление строку по индексу
  const handleDeleteRow = useCallback(
    (index: number) => {
      const updated = [...items];
      updated.splice(index, 1);
      onItemsChange?.(updated);
    },
    [items, onItemsChange]
  );

  // Добавление новую пустую строку в конец
  const handleAddEmptyRow = useCallback(() => {
    const updated = [...items, createEmptyItem()];
    onItemsChange?.(updated);
  }, [items, onItemsChange, createEmptyItem]);

  return {
    selectedCells,
    setSelectedCells,
    updateCell,
    updateSelectedCells,
    handleAddRow,
    handleDeleteRow,
    handleAddEmptyRow,
  };
}
