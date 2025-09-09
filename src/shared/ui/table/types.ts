import type { ColumnInstance, Column as RTColumn } from 'react-table';

export type DataType =
  | 'checkbox'
  | 'drag-handle'
  | 'plus'
  | 'text'
  | 'select'
  | 'delete'
  | 'number';

export type LabeledOption = {
  label: string;
  value: string;
  backgroundColor?: string;
};

export type TableRow = {
  select_value?: string;
  item_name?: string;
  name?: string;
  value?: string;
  values?: LabeledOption[];
  options?: LabeledOption[];
  isNewRow?: boolean;
  [key: string]: string | number | boolean | Array<LabeledOption> | undefined;
};

export type TableColumn = {
  id: string;
  label: string;
  accessor: string;
  dataType: DataType;
  created?: boolean;
  options?: LabeledOption[];
  className?: string;
  width?: number;
  disableResizing?: boolean;
};

export type TableState = {
  columns: CustomColumn[];
  mainRows: TableRow[]; // Основные строки (видимые)
  dopRows: TableRow[]; // Дополнительные строки (склад)
  skipReset?: boolean;
  selectedRowIndices?: number[];
};

export type CustomColumn = RTColumn<TableRow> & {
  dataType?: DataType;
  created?: boolean;
  label?: string;
  options?: { label: string; backgroundColor?: string }[];
};

export interface CustomColumnInstance extends ColumnInstance<TableRow> {
  dataType?: DataType;
  className?: string;
}

export type TableAction =
  | { type: 'update_data'; data: TableRow[] }
  | {
      type: 'add_option_to_row';
      rowIndex: number;
      option: LabeledOption;
      target: 'name' | 'value' | 'select_value';
    }
  | { type: 'insert_row'; triggeredFromRow?: number; index?: number }
  | { type: 'toggle_row_selection'; rowIndex: number }
  | { type: 'delete_row'; index: number }
  | { type: 'update_cell'; rowIndex: number; columnId: string | number; value: string | number }
  | { type: 'init' }
  | {
      type: 'add_option_to_column';
      columnId: string | number;
      option: string;
      backgroundColor?: string;
    }
  | { type: 'update_column_type'; columnId: string | number; dataType: string }
  | { type: 'update_column_header'; columnId: string | number; label: string }
  | { type: 'add_column_to_left'; columnId: string | number; focus: boolean }
  | { type: 'add_column_to_right'; columnId: string | number; focus: boolean }
  | { type: 'delete_column'; columnId: string | number }
  | { type: 'update_row_by_name'; rowIndex: number; name: string }
  | { type: 'update_row_by_value'; rowIndex: number; name: string };
