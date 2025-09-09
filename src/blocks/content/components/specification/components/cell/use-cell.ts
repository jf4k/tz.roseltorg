import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import type { ISpecificationItem } from '@api';
import type { TextAreaRef } from 'antd/es/input/TextArea';
import { useKeyFullTextClear } from '@hooks/use-keyboard';
import { useSelection } from '../selection';

export function useCell(
  value: string | number,
  rowIndex: number,
  columnId: keyof ISpecificationItem,
  updateCell: (rowIndex: number, columnId: keyof ISpecificationItem, value: string) => void
) {
  const [inputValue, setInputValue] = useState(() => String(value));
  const { selected, setSelected, updateSelectedCells } = useSelection();
  const inputRef = useRef<TextAreaRef>(null);

  // Определение выделена ли ячейка
  const isSelected = useMemo(
    () => selected.some((c) => c.rowIndex === rowIndex && c.columnId === columnId),
    [selected, rowIndex, columnId]
  );

  // Синхронизация локального состояния с приходящим значением
  useEffect(() => {
    setInputValue(String(value));
  }, [value]);

  // При выделении ставим фокус и курсор в конец
  useEffect(() => {
    if (isSelected && inputRef.current) {
      const textarea = inputRef.current.resizableTextArea?.textArea;
      if (textarea) {
        textarea.focus();
        const len = textarea.value.length;
        textarea.setSelectionRange(len, len);
      }
    }
  }, [isSelected]);

  // Обработка клика по ячейке
  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;

      // Выделение диапазона с Shift
      if (e.shiftKey && selected.length > 0) {
        e.preventDefault();
        const last = selected[selected.length - 1];
        const minRow = Math.min(last.rowIndex, rowIndex);
        const maxRow = Math.max(last.rowIndex, rowIndex);

        setSelected((prev) => [
          ...prev.filter((c) => c.columnId !== columnId),
          ...Array.from({ length: maxRow - minRow + 1 }, (_, i) => ({
            rowIndex: minRow + i,
            columnId,
          })),
        ]);
        return;
      }

      // Множественное выделение с Ctrl/Cmd
      if (e.ctrlKey || e.metaKey) {
        e.preventDefault();
        setSelected((prev) => {
          const exists = prev.some((c) => c.rowIndex === rowIndex && c.columnId === columnId);
          return exists
            ? prev.filter((c) => !(c.rowIndex === rowIndex && c.columnId === columnId))
            : [...prev, { rowIndex, columnId }];
        });
        return;
      }

      // Обычное одиночное выделение
      if (!isSelected) {
        setSelected([{ rowIndex, columnId }]);
      }
    },
    [selected, rowIndex, columnId, setSelected, isSelected]
  );

  // Выделение при фокусе
  const handleFocus = useCallback(() => {
    if (!isSelected) {
      setSelected([{ rowIndex, columnId }]);
    }
  }, [isSelected, rowIndex, columnId, setSelected]);

  const isCurrentSelected = selected.some(
    (c) => c.rowIndex === rowIndex && c.columnId === columnId
  );

  const textarea = inputRef.current?.resizableTextArea?.textArea ?? null;

  useKeyFullTextClear({
    keys: ['Delete', 'Backspace'],
    isActive: isCurrentSelected,
    textarea,
    onClear: () => {
      updateSelectedCells('', true);
      setInputValue('');
    },
  });

  const handleChange = useCallback(
    (val: string) => {
      setInputValue(val);

      if (selected.length > 1) {
        // Для множественного выделения
        const diff = val.length - inputValue.length;

        if (diff > 0) {
          // Добавление текста
          const addedValue = val.slice(inputValue.length);
          updateSelectedCells(addedValue);
        } else {
          // Удаление в множественном выделении
          updateCell(rowIndex, columnId, val);
        }
      }
      // Для одиночной ячейки updateCell не вызываем сразу — только при blur
    },
    [selected, inputValue, updateSelectedCells, updateCell, rowIndex, columnId]
  );

  return {
    inputValue,
    setInputValue,
    isSelected,
    inputRef,
    handleMouseDown,
    handleFocus,
    handleChange,
  };
}
