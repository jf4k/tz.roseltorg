import { useMemo, useRef } from 'react';
import { useTable } from 'react-table';
import { Button } from 'antd';
import { Plus } from 'lucide-react';
import type { IProductType, ISpecification } from '@api';
import { useBreakpoint } from '@hooks/use-breakpoint';
import useClickOutside from '@hooks/use-click-outside';
import { Table } from './components/table';
import { Header } from './components/header';
import { getColumns } from './components/columns';
import { SelectionProvider } from './components/selection';
import { useSpecification } from './use-specification';

interface Props {
  specification: ISpecification;
  productType: IProductType;
  onItemsChange?: (items: ISpecification['items']) => void;
  onChangeField?: (key: keyof ISpecification, value: string | number) => void;
}

export const Specification = ({ specification, productType, onItemsChange }: Props) => {
  const data = specification.items;
  const isDesktop = useBreakpoint(1024);
  const tableContainer = useRef(null);

  const {
    selectedCells,
    updateCell,
    handleAddRow,
    handleDeleteRow,
    setSelectedCells,
    handleAddEmptyRow,
    updateSelectedCells,
  } = useSpecification(data, onItemsChange);

  const columns = useMemo(
    () => getColumns(isDesktop, productType, updateCell, handleAddRow, handleDeleteRow),
    [isDesktop, productType, updateCell, handleAddRow, handleDeleteRow]
  );

  useClickOutside(tableContainer, () => {
    if (selectedCells.length) setSelectedCells([]);
  });

  const tableInstance = useTable({ columns, data });

  return (
    <div className='max-w-full w-full'>
      <Header empty={!data.length} />

      <div ref={tableContainer} className='mt-4'>
        {data.length === 0 ? (
          <Button onClick={handleAddEmptyRow} icon={<Plus />}>
            Добавить спецификацию
          </Button>
        ) : (
          <SelectionProvider
            value={{ selected: selectedCells, setSelected: setSelectedCells, updateSelectedCells }}
          >
            <Table {...tableInstance} />
          </SelectionProvider>
        )}
      </div>
    </div>
  );
};

export default Specification;
