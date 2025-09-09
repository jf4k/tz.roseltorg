import React, { useState, useMemo, useCallback } from 'react';
import { Button, Popover, Menu, Input, Tooltip } from 'antd';
import type { MenuProps } from 'antd';
import type { IDocument } from '@api/types';
import { Trash2, Copy } from 'lucide-react';

type Props = {
  current?: string;
  records: IDocument[];
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onRemoveAll: () => void;
  onDuplicate: (id: string) => void;
  children: React.ReactNode;
};

type GroupedRecords = Record<'current' | 'today' | 'yesterday' | 'earlier', IDocument[]>;

type GroupConfig = {
  key: keyof GroupedRecords;
  label?: string;
};

const GROUP_CONFIGS: GroupConfig[] = [
  { key: 'current' },
  { key: 'today', label: 'Сегодня' },
  { key: 'yesterday', label: 'Вчера' },
  { key: 'earlier', label: 'Ранее' },
];

const getStartOfDay = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

const formatRelativeTime = (date: Date): string => {
  const now = Date.now();
  const diffMs = now - date.getTime();
  const diffMin = Math.floor(diffMs / (1000 * 60));

  if (diffMin < 1) return 'Только что';
  if (diffMin < 60) return `${diffMin} мин назад`;

  const diffH = Math.floor(diffMin / 60);
  return `${diffH} ч назад`;
};

const groupRecords = (records: IDocument[], current?: string): GroupedRecords => {
  const now = new Date();
  const today = getStartOfDay(now);
  const yesterday = today - 24 * 60 * 60 * 1000;

  return records.reduce<GroupedRecords>(
    (groups, record) => {
      if (record.file_id === current) {
        groups.current.push(record);
        return groups;
      }

      const recordDate = new Date(record.meta?.updated_at || 0);
      const recordDay = getStartOfDay(recordDate);

      if (recordDay === today) {
        groups.today.push(record);
      } else if (recordDay === yesterday) {
        groups.yesterday.push(record);
      } else {
        groups.earlier.push(record);
      }

      return groups;
    },
    { current: [], today: [], yesterday: [], earlier: [] }
  );
};

export const Records: React.FC<Props> = ({
  records,
  current,
  onSelect,
  onRemove,
  onRemoveAll,
  onDuplicate,
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const groupedRecords = useMemo(() => groupRecords(records, current), [records, current]);

  const getItemName = (record: IDocument) =>
    record.content?.characteristics?.[0]?.item_name || 'Без названия';

  const getDescription = (record: IDocument) => record.content?.characteristics?.[0]?.OKPD2 || '';

  // ищем текущий документ
  // const currentDoc = useMemo(() => records.find((r) => r.file_id === current), [records, current]);
  // const currentTitle = currentDoc ? getItemName(currentDoc) : 'Текущий';

  const filteredRecords = useMemo(() => {
    if (!search.trim()) return groupedRecords;

    const query = search.toLowerCase();

    const filterFn = (record: IDocument) =>
      getItemName(record).toLowerCase().includes(query) ||
      getDescription(record).toLowerCase().includes(query);

    return (Object.keys(groupedRecords) as (keyof GroupedRecords)[]).reduce<GroupedRecords>(
      (acc, key) => {
        acc[key] = groupedRecords[key].filter(filterFn);
        return acc;
      },
      { current: [], today: [], yesterday: [], earlier: [] }
    );
  }, [groupedRecords, search]);

  const menuItems: MenuProps['items'] = useMemo(() => {
    const items: MenuProps['items'] = [];

    GROUP_CONFIGS.forEach(({ key, label }) => {
      if (filteredRecords[key].length > 0) {
        items.push({
          type: 'group' as const,
          label,
          children: filteredRecords[key].map((record) => {
            const recordDate = new Date(record.meta?.updated_at || 0);
            const timeLabel = key === 'today' ? ` ${formatRelativeTime(recordDate)}` : '';

            return {
              key: record.file_id,
              label: (
                <div className='flex flex-col'>
                  <span className='font-medium truncate'>{getItemName(record)}</span>
                  <div className='text-xs text-[var(--color-muted)] mt-1'>
                    {/* {getDescription(record)} */}
                    {timeLabel}
                  </div>
                </div>
              ),
              extra: (
                <div className='flex items-center gap-2.5'>
                  <Tooltip title='Дублировать'>
                    <Copy
                      size={15}
                      className='shrink-0 hover:opacity-70 transition-opacity cursor-pointer'
                      onClick={(e) => {
                        e.stopPropagation();
                        onDuplicate(record.file_id);
                      }}
                    />
                  </Tooltip>

                  <Tooltip title='Удалить'>
                    <Trash2
                      size={15}
                      className='shrink-0 hover:opacity-70 transition-opacity cursor-pointer'
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(record.file_id);
                      }}
                    />
                  </Tooltip>
                </div>
              ),
            };
          }),
        });
      }
    });

    return items;
  }, [filteredRecords, onRemove, onDuplicate]);

  const handleMenuClick = useCallback(
    (key: string) => {
      setOpen(false);
      onSelect(key);
    },
    [onSelect]
  );

  return (
    <Popover
      trigger='hover'
      open={open}
      // open
      onOpenChange={setOpen}
      content={
        <div className='flex flex-col w-79 max-h-45vh'>
          {/* Заголовок — текущий документ */}
          <div className='px-2 py-1.5 font-semibold text-lg text-[var(--color-primary)]'>
            История
          </div>

          {/* Поиск */}
          {records.length > 0 && (
            <div className='mt-2'>
              <Input
                size='middle'
                // bordered={false}
                placeholder='Поиск по истории...'
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                allowClear
                className='flex-1'
                // autoFocus
              />
            </div>
          )}

          {/* Список */}
          <Menu
            selectedKeys={current ? [current] : []}
            items={menuItems}
            onClick={({ key }) => handleMenuClick(key)}
            className='max-h-32vh overflow-y-auto'
            mode='vertical'
          />

          {/* Очистка */}
          <Button
            type='text'
            className='mt-1'
            danger
            size='small'
            onClick={onRemoveAll}
            icon={<Trash2 size={16} />}
          >
            Очистить историю
          </Button>
        </div>
      }
    >
      {children}
    </Popover>
  );
};

export default Records;
