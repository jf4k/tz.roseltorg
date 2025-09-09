import { useCallback, type ChangeEvent } from 'react';
import { Input } from 'antd';
import type { ISpecificationItem } from '@api';
import { useKeyCommit } from '@hooks/use-keyboard';
import { useCell } from './use-cell';
import { useSelection } from '../selection';
import cl from '../../styles.module.scss';

interface Props {
  rowIndex: number;
  columnId: keyof ISpecificationItem;
  value: string | number;
  updateCell: (rowIndex: number, columnId: keyof ISpecificationItem, value: string) => void;
}

export const Cell = ({ value, rowIndex, columnId, updateCell }: Props) => {
  const { inputRef, inputValue, handleFocus, handleChange, handleMouseDown } = useCell(
    value,
    rowIndex,
    columnId,
    updateCell
  );
  const { selected, setSelected } = useSelection();

  const handleBlur = useCallback(() => {
    if (selected.length <= 1) {
      updateCell(rowIndex, columnId, inputValue);
    }
  }, [rowIndex, columnId, inputValue, updateCell, selected.length]);

  const isCurrentCell =
    selected.length > 0 && selected[0].rowIndex === rowIndex && selected[0].columnId === columnId;

  useKeyCommit({
    key: 'Escape',
    isActive: isCurrentCell,
    onCommit: () => {
      updateCell(rowIndex, columnId, inputValue);
      setSelected([]);
    },
  });

  return (
    <Input.TextArea
      ref={inputRef}
      value={inputValue}
      onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleChange(e.target.value)}
      onMouseDown={handleMouseDown}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className={cl['spec-input']}
      autoSize
    />
  );
};

export default Cell;
