import { shortId } from '@utils';
import type { LabeledOption, TableState, TableRow, TableAction } from './types';

const swapRows = (actual: TableRow[], toFilter: TableRow[]) => {
  const result = [
    actual.filter((row, i) => actual.findIndex((r) => r.name === row.name) === i),
    toFilter.filter((row) => row.name && !actual.find((r) => r.name === row.name)),
  ];
  console.log('result', result);
  return result;
};

function reducer(state: TableState, action: TableAction): TableState {
  switch (action.type) {
    case 'update_data':
      return {
        ...state,
        mainRows: action.data, // Обновляем mainRows
        skipReset: true,
      };

    case 'add_option_to_row': {
      const newMainRows = [...state.mainRows];
      const row = { ...newMainRows[action.rowIndex] };

      const addUniqueOption = (options: LabeledOption[] = []): LabeledOption[] =>
        [...options, action.option].filter(
          (opt, i, self) => self.findIndex((o) => o.label === opt.label) === i
        );

      if (action.target === 'name') {
        row.options = addUniqueOption(row.options);
      } else {
        row.values = addUniqueOption(row.values);
      }

      newMainRows[action.rowIndex] = row;

      const [actual, filtered] = swapRows(newMainRows, state.dopRows);

      return {
        ...state,
        skipReset: true,
        mainRows: actual,
        dopRows: filtered,
      };
    }

    case 'insert_row': {
      const newMainRows = [...state.mainRows];
      const newDopRows = [...state.dopRows];

      let indicesToInsert: number[];

      if (state.selectedRowIndices && state.selectedRowIndices.length > 0) {
        indicesToInsert = [...state.selectedRowIndices].sort((a, b) => b - a);
      } else if (action.triggeredFromRow !== undefined && action.triggeredFromRow >= 0) {
        indicesToInsert = [action.triggeredFromRow];
      } else {
        indicesToInsert = [newMainRows.length];
      }

      for (const index of indicesToInsert) {
        const currentRow = newMainRows[index];

        let newRow: TableRow;
        if (newDopRows.length > 0) {
          const [firstDopRow] = newDopRows;
          newRow = { ...firstDopRow, isNewRow: true };
          newDopRows.splice(0, 1);
        } else {
          newRow = {
            id: shortId(),
            item_name: currentRow?.item_name ?? '',
            name: '',
            value: '',
            options: [],
            nameOptions: [],
            isNewRow: true,
          };
        }

        newMainRows.splice(index + 1, 0, newRow);
      }
      const [actual, filtered] = swapRows(newMainRows, newDopRows);

      return {
        ...state,
        mainRows: actual,
        dopRows: filtered,
        skipReset: true,
        selectedRowIndices: [],
      };
    }

    case 'toggle_row_selection': {
      const selected = new Set(state.selectedRowIndices);

      if (selected.has(action.rowIndex)) {
        selected.delete(action.rowIndex);
      } else {
        selected.add(action.rowIndex);
      }

      return {
        ...state,
        selectedRowIndices: [...selected],
      };
    }

    case 'delete_row': {
      const indices = [...(state.selectedRowIndices || []), action.index];
      const removedRows = state.mainRows.filter((_, index) => indices.includes(index));
      const newDopRows = [...state.dopRows, ...removedRows];

      const [actual, filtered] = swapRows(newDopRows, state.mainRows);

      return {
        ...state,
        mainRows: filtered,
        dopRows: actual,
        selectedRowIndices: indices.filter((i) => i !== action.index),
        skipReset: true,
      };
    }

    // ... остальные case остаются без изменений, но работают с mainRows
    case 'add_option_to_column': {
      const optionIndex = state.columns.findIndex((column) => column.id === action.columnId);
      return {
        ...state,
        skipReset: true,
        columns: [
          ...state.columns.slice(0, optionIndex),
          {
            ...state.columns[optionIndex],
            options: [
              ...(state.columns[optionIndex].options ?? []),
              { label: action.option, backgroundColor: action.backgroundColor },
            ],
          },
          ...state.columns.slice(optionIndex + 1),
        ],
      };
    }

    case 'update_column_type': {
      const typeIndex = state.columns.findIndex((column) => column.id === action.columnId);
      switch (action.dataType) {
        case 'number':
          if (state.columns[typeIndex].dataType === 'number') return state;
          return {
            ...state,
            columns: [
              ...state.columns.slice(0, typeIndex),
              { ...state.columns[typeIndex], dataType: action.dataType },
              ...state.columns.slice(typeIndex + 1),
            ],
            mainRows: state.mainRows.map((row) => ({
              ...row,
              [action.columnId]: isNaN(Number(row[action.columnId]))
                ? ''
                : Number.parseInt(row[action.columnId] as string, 10),
            })),
          };

        case 'select':
          if (state.columns[typeIndex].dataType === 'select') {
            return {
              ...state,
              columns: [
                ...state.columns.slice(0, typeIndex),
                { ...state.columns[typeIndex], dataType: action.dataType },
                ...state.columns.slice(typeIndex + 1),
              ],
              skipReset: true,
            };
          } else {
            const options: Array<{ label: string; backgroundColor: string }> = [];

            state.mainRows.forEach((row) => {
              if (row[action.columnId]) {
                options.push({
                  label: row[action.columnId] as string,
                  backgroundColor: '#FFF',
                });
              }
            });
            return {
              ...state,
              columns: [
                ...state.columns.slice(0, typeIndex),
                {
                  ...state.columns[typeIndex],
                  dataType: action.dataType,
                  options: [...(state.columns[typeIndex].options ?? []), ...options],
                },
                ...state.columns.slice(typeIndex + 1),
              ],
              skipReset: true,
            };
          }

        case 'text':
          if (state.columns[typeIndex].dataType === 'text') return state;
          return {
            ...state,
            skipReset: true,
            columns: [
              ...state.columns.slice(0, typeIndex),
              { ...state.columns[typeIndex], dataType: action.dataType },
              ...state.columns.slice(typeIndex + 1),
            ],
            mainRows: state.mainRows.map((row) => ({
              ...row,
              [action.columnId]: row[action.columnId] + '',
            })),
          };

        default:
          return state;
      }
    }

    case 'update_column_header': {
      const index = state.columns.findIndex((column) => column.id === action.columnId);
      return {
        ...state,
        skipReset: true,
        columns: [
          ...state.columns.slice(0, index),
          { ...state.columns[index], label: action.label },
          ...state.columns.slice(index + 1),
        ],
      };
    }

    case 'update_row_by_value': {
      const { rowIndex, name } = action;

      const newMainRows = state.mainRows.map((row, i) => {
        if (i !== rowIndex) return row;
        const currentValues = row.values || [];
        const filteredValues = currentValues?.filter((v) => v.value !== name);
        const newValues = [{ label: name, value: name }, ...filteredValues];

        return {
          ...row,
          value: name,
          select_value: name,
          values: newValues,
        };
      });

      const [actual, filtered] = swapRows(newMainRows, state.dopRows);

      return {
        ...state,
        skipReset: true,
        mainRows: actual,
        dopRows: filtered,
      };
    }

    case 'update_row_by_name': {
      const { rowIndex, name } = action;
      const newMainRows = [...state.mainRows];
      const oldMainRow = newMainRows[rowIndex];

      const oldDopRow = state.dopRows.find((row) => row.name === name);

      newMainRows[rowIndex] = {
        ...oldDopRow,
        name,
        value: '',
        select_value: undefined,
      };

      const [actual, filtered] = swapRows(newMainRows, [...state.dopRows, oldMainRow]);

      return {
        ...state,
        skipReset: true,
        mainRows: actual,
        dopRows: filtered,
      };
    }

    case 'update_cell': {
      if (action.columnId === 'name') {
        return reducer(state, {
          type: 'update_row_by_name',
          name: action.value ? String(action.value) : '',
          rowIndex: action.rowIndex,
        });
      } else if (action.columnId === 'value') {
        return reducer(state, {
          type: 'update_row_by_value',
          name: action.value ? String(action.value) : '',
          rowIndex: action.rowIndex,
        });
      }

      const newMainRows = state.mainRows.map((row, index) => {
        if (index === action.rowIndex) {
          const isSelectionColumn = action.columnId === 'selection';
          return {
            ...row,
            [action.columnId]: action.value,
            ...(isSelectionColumn && { selected: action.value }),
          };
        }
        return row;
      });
      const [actual, filtered] = swapRows(newMainRows, state.dopRows);
      return {
        ...state,
        skipReset: true,
        mainRows: actual,
        dopRows: filtered,
      };
    }
    case 'add_column_to_left': {
      const leftIndex = state.columns.findIndex((column) => column.id === action.columnId);
      const leftId = shortId();
      return {
        ...state,
        skipReset: true,
        columns: [
          ...state.columns.slice(0, leftIndex),
          {
            id: leftId,
            label: 'Column',
            accessor: leftId,
            dataType: 'text',
            created: action.focus && true,
            options: [],
          },
          ...state.columns.slice(leftIndex),
        ],
      };
    }

    case 'add_column_to_right': {
      const rightIndex = state.columns.findIndex((column) => column.id === action.columnId);
      const rightId = shortId();
      return {
        ...state,
        skipReset: true,
        columns: [
          ...state.columns.slice(0, rightIndex + 1),
          {
            id: rightId,
            label: 'Column',
            accessor: rightId,
            dataType: 'text',
            created: action.focus && true,
            options: [],
          },
          ...state.columns.slice(rightIndex + 1),
        ],
      };
    }

    case 'delete_column': {
      const deleteIndex = state.columns.findIndex((column) => column.id === action.columnId);
      return {
        ...state,
        skipReset: true,
        columns: [...state.columns.slice(0, deleteIndex), ...state.columns.slice(deleteIndex + 1)],
      };
    }

    default:
      return state;
  }
}

export default reducer;
