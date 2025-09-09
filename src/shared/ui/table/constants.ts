export const DataTypes = Object.freeze({
  TEXT: 'text',
  NUMBER: 'number',
  SELECT: 'select',
  CHECKBOX: 'checkbox',
  DRAG_HANDLE: 'drag-handle',
  PLUS: 'plus',
  DELETE: 'delete',
});

export const Constants = Object.freeze({
  ADD_COLUMN_ID: 999999,
});

export type DataType = (typeof DataTypes)[keyof typeof DataTypes];
