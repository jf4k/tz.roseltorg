import PlusCell from './cells/plus-cell';
import TextCell from './cells/text-cell';
import NumberCell from './cells/number-cell';
import SelectCell from './cells/select-cell';
import CheckboxCell from './cells/checkbox-cell';
import DragHandleCell from './cells/drag-handle-cell';
import DeleteCell from './cells/delete-cell';
import { DataTypes } from '../../constants';

import type { CustomColumnInstance, TableRow, TableAction } from '../../types';

type Props = {
  value: string;
  row: {
    index: number;
    original: TableRow;
  };
  column: CustomColumnInstance;
  dispatch: React.Dispatch<TableAction>;
  selectedRowIndices?: number[];
  className?: string;
};

export default function Cell({
  value: initialValue,
  row: { index, original },
  column: { id, dataType },
  dispatch,
  selectedRowIndices,
}: Props) {
  const isSelected = selectedRowIndices?.includes(index);
  const options = id === 'name' ? original.options || [] : original.values || [];

  if (id === 'name' || id === 'value') {
    return (
      <SelectCell
        initialValue={initialValue}
        options={options}
        chevron={id === 'value'}
        className={id === 'name' ? 'font-semibold' : ''}
        onChange={(newValue) =>
          dispatch({ type: 'update_cell', columnId: id, rowIndex: index, value: newValue })
        }
      />
    );
  }

  switch (dataType) {
    case DataTypes.TEXT:
      return (
        <TextCell
          initialValue={initialValue}
          onChange={(newValue) =>
            dispatch({ type: 'update_cell', columnId: id, rowIndex: index, value: newValue })
          }
        />
      );

    case DataTypes.NUMBER:
      return (
        <NumberCell
          initialValue={initialValue}
          onChange={(newValue) =>
            dispatch({ type: 'update_cell', columnId: id, rowIndex: index, value: newValue })
          }
        />
      );

    case DataTypes.SELECT:
      return (
        <SelectCell
          initialValue={initialValue}
          options={original.options || []}
          onChange={(newValue) =>
            dispatch({ type: 'update_cell', columnId: id, rowIndex: index, value: newValue })
          }
        />
      );

    case DataTypes.CHECKBOX:
      return (
        <CheckboxCell
          isSelected={isSelected}
          onChange={() => dispatch({ type: 'toggle_row_selection', rowIndex: index })}
        />
      );

    case DataTypes.DRAG_HANDLE:
      return <DragHandleCell />;

    case DataTypes.PLUS:
      return (
        <PlusCell
          onClick={() =>
            dispatch({ type: 'insert_row', index: index + 1, triggeredFromRow: index })
          }
        />
      );

    case DataTypes.DELETE:
      return <DeleteCell onClick={() => dispatch({ type: 'delete_row', index })} />;

    default:
      return <span></span>;
  }
}
