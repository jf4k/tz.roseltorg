import type { TableColumn } from '@ui/table/types';

const columns: TableColumn[] = [
  {
    id: 'selection',
    label: '',
    accessor: 'selection',
    dataType: 'checkbox',
    className: 'hidden-col',
    disableResizing: true,
  },
  {
    id: 'drag-handle',
    label: '',
    accessor: 'drag-handle',
    dataType: 'drag-handle',
    className: 'hidden-col',
    disableResizing: true,
  },
  {
    id: 'delete',
    label: '',
    accessor: 'delete',
    dataType: 'delete',
    className: 'hidden-col',
    disableResizing: true,
  },
  {
    id: 'plus',
    label: '',
    accessor: 'plus',
    dataType: 'plus',
    className: 'hidden-col',
    disableResizing: true,
  },
  {
    id: 'name',
    label: 'Наименование',
    accessor: 'name',
    dataType: 'text',
    className: 'name-col',
  },
  {
    id: 'value',
    label: 'Значение',
    accessor: 'value',
    dataType: 'select',
  },
];

export default columns;
