import { Input, Flex, Tooltip, Button } from 'antd';
import { type Column, type Row } from 'react-table';
import { Plus, Trash2 } from 'lucide-react';
import { UnorderedListOutlined } from '@ant-design/icons';
import type { IProductType, ISpecificationItem } from '@api';
import { Cell } from './cell';
import cl from '../styles.module.scss';

interface Props {
  row: Row<ISpecificationItem>;
  value: ISpecificationItem[keyof ISpecificationItem];
}

// todo - api Content.specification
export const getColumns = (
  isDesktop: boolean,
  productType: IProductType,
  updateCell: <K extends keyof ISpecificationItem>(
    rowIndex: number,
    columnId: K,
    value: ISpecificationItem[K]
  ) => void,
  handleAddRow: (index: number) => void,
  handleDeleteRow: (index: number) => void
): Column<ISpecificationItem>[] => [
  {
    Header: '',
    id: 'actions',
    Cell: ({ row }: Props) => {
      const UtilityCells = (
        <Flex gap={8} justify='flex-end' className={cl['actions-row']}>
          <Tooltip title={<small>Удалить</small>}>
            <span className='svg-icon svg-gray cursor-pointer'>
              <Trash2 onClick={() => handleDeleteRow(row.index)} strokeWidth={1.5} />
            </span>
          </Tooltip>

          <Tooltip title={<small>Новая строка</small>}>
            <span className='svg-icon svg-gray cursor-pointer'>
              <Plus onClick={() => handleAddRow(row.index)} size={15} />
            </span>
          </Tooltip>
        </Flex>
      );

      return isDesktop ? (
        UtilityCells
      ) : (
        <Tooltip placement='right' color='#fff' title={UtilityCells}>
          <Button type='text' icon={<UnorderedListOutlined />} />
        </Tooltip>
      );
    },
    className: cl['actions-col'],
  } as Column<ISpecificationItem> & { className: string },

  {
    Header: '№',
    Cell: ({ row }: Props) => <Input value={row.index + 1} className={cl['spec-input']} readOnly />,
    className: cl['num-col'],
  } as Column<ISpecificationItem> & { className: string },

  {
    Header: 'Наименование',
    accessor: 'item_name',
    Cell: ({ row, value }: Props) => (
      <Cell
        rowIndex={row.index}
        columnId='item_name'
        value={typeof value === 'string' || typeof value === 'number' ? value : ''}
        updateCell={updateCell}
      />
    ),
  },
  {
    Header: productType === 'product' ? 'Количество' : 'Объем',
    accessor: 'quantity',
    Cell: ({ row, value }: Props) => (
      <Cell
        rowIndex={row.index}
        columnId='quantity'
        value={typeof value === 'string' || typeof value === 'number' ? value : ''}
        updateCell={updateCell}
      />
    ),
  },
  {
    Header: 'Цена',
    accessor: 'price',
    Cell: ({ row, value }: Props) => (
      <Cell
        rowIndex={row.index}
        columnId='price'
        value={typeof value === 'string' || typeof value === 'number' ? value : ''}
        updateCell={updateCell}
      />
    ),
  },
  {
    Header: 'Срок',
    accessor: 'delivery_deadline',
    Cell: ({ row, value }: Props) => (
      <Cell
        rowIndex={row.index}
        columnId='delivery_deadline'
        value={typeof value === 'string' || typeof value === 'number' ? value : ''}
        updateCell={updateCell}
      />
    ),
  },
  {
    Header: 'Адрес',
    accessor: 'address',
    Cell: ({ row, value }: Props) => (
      <Cell
        rowIndex={row.index}
        columnId='address'
        value={typeof value === 'string' || typeof value === 'number' ? value : ''}
        updateCell={updateCell}
      />
    ),
  },
];
