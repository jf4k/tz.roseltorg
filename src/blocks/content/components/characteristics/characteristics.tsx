import { useCallback, useMemo, type ReactNode } from 'react';
import { Typography } from 'antd';
import { Content, type ICharacteristic } from '@api';
import OKPD2Info from '@ui/okpd2-info';
import Table, { type TableRow } from '@ui/table';
import EditableTag from '@ui/editable-tag';
import Asterisk from '@ui/asterisk';
import { mapCharacteristicsToRows, mapRowsToCharacteristics } from './utils';
import columns from './columns';

interface Props {
  id?: string;
  characteristic: ICharacteristic;
  onChange: (characteristic: ICharacteristic) => void;
}

function Title({ title, tooltip }: { title: string | ReactNode; tooltip?: React.ReactNode }) {
  const element = <Typography.Title level={3}>{title}</Typography.Title>;
  return tooltip ? <Asterisk tooltip={tooltip}>{element}</Asterisk> : element;
}

export function Characteristics({ id, characteristic, onChange }: Props) {
  const { mainRows, dopRows } = mapCharacteristicsToRows(characteristic);

  const handleChange = useCallback(
    (key: keyof ICharacteristic) => (value: string) => {
      onChange({ ...characteristic, [key]: value });
    },
    [characteristic, onChange]
  );

  const handleTableChange = useCallback(
    (mainRows: TableRow[], dopRows: TableRow[]) => {
      onChange(mapRowsToCharacteristics(mainRows, dopRows, characteristic));
    },
    [characteristic, onChange]
  );
  const items = useMemo(() => Content.characteristic(characteristic), [characteristic]);

  const render = () => {
    return items.map((item) => {
      if (item.id === 'main_chars') {
        return (
          <div key={item.id} className='w-full flex flex-col gap-5'>
            <Title
              title={item.label}
              tooltip={<Typography.Text>Данные актуальны на июнь 2024 года</Typography.Text>}
            />

            <Table
              columns={columns}
              mainRows={mainRows}
              dopRows={dopRows}
              onChange={({ mainRows, dopRows }) => handleTableChange(mainRows, dopRows)}
            />
          </div>
        );
      }

      if (!item.value) return null;

      const tooltip = item.id === 'OKPD2' ? <OKPD2Info code={item.value} /> : undefined;

      return (
        <div key={item.id} className='w-full relative flex items-center gap-8'>
          <div className='flex flex-col gap-1.5 flex-1'>
            <Title title={item.label} tooltip={tooltip} />
            <EditableTag html={String(item.value).trim() || '—'} onChange={handleChange(item.id)} />
          </div>
        </div>
      );
    });
  };

  return (
    <div data-table-id={id} className='characteristics w-full max-w-full p-4.5'>
      <div className='w-full flex flex-col gap-5.5'>{render()}</div>
    </div>
  );
}

export default Characteristics;
