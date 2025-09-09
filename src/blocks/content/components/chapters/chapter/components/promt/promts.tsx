import React, { useMemo, useCallback, useState } from 'react';
import { Menu } from 'antd';
import { CloseOutlined, ReloadOutlined, CheckOutlined, LoadingOutlined } from '@ant-design/icons';
import { FileSearch, Compass, Equal, Wand, Text } from 'lucide-react';

type Callback = (prompt?: string) => Promise<void> | void;

const PROMPT_GROUPS = [
  {
    title: 'Улучшения',
    items: [
      { label: 'Сделать подробнее', icon: <Text size={17} /> },
      { label: 'Сделать меньше пунктов', icon: <Equal size={16} /> },
      { label: 'Упростить текст', icon: <Wand size={15} /> },
    ],
  },
  {
    title: 'Задать вопрос',
    items: [
      { label: 'В чём суть главы?', icon: <FileSearch size={16} /> },
      { label: 'Зачем нужна глава?', icon: <Compass size={16} /> },
    ],
  },
];

const ACTION_ITEMS = [
  {
    id: 'confirm',
    label: 'Подтвердить',
    icon: <CheckOutlined />,
  },
  {
    id: 'cancel',
    label: 'Отменить',
    icon: <CloseOutlined />,
  },
  {
    id: 'retry',
    label: 'Повторить',
    icon: <ReloadOutlined />,
  },
] as const;

interface Props {
  modification?: boolean;
  onApply: Callback;
  onConfirm?: Callback;
  onCancel?: Callback;
  onTryAgain?: Callback;
}

export const Promts = ({ modification, onApply, onConfirm, onCancel, onTryAgain }: Props) => {
  const [loadingKey, setLoadingKey] = useState<string | null>(null);

  const callbacks = useMemo(
    () => ({ confirm: onConfirm, cancel: onCancel, retry: onTryAgain }),
    [onConfirm, onCancel, onTryAgain]
  );

  const handleClick = useCallback(
    async (key: string, callback?: Callback) => {
      if (loadingKey || !callback) return;

      try {
        setLoadingKey(key);
        await Promise.resolve(callback());
      } catch (error) {
        console.error('Prompt action failed:', error);
      } finally {
        setLoadingKey(null);
      }
    },
    [loadingKey]
  );

  const renderLabel = useCallback(
    (key: string, icon: React.ReactNode, label: React.ReactNode) => (
      <div className='flex items-center gap-2'>
        {loadingKey === key ? <LoadingOutlined spin style={{ fontSize: 16 }} /> : icon}
        {label}
      </div>
    ),
    [loadingKey]
  );

  const menuItems = useMemo(() => {
    if (modification) {
      return ACTION_ITEMS.map((action) => ({
        key: action.id,
        label: renderLabel(action.id, action.icon, action.label),
        onClick: () => handleClick(action.id, callbacks[action.id]),
      }));
    }

    return PROMPT_GROUPS.map((group) => ({
      type: 'group' as const,
      label: group.title,
      children: group.items.map((item, itemIndex) => {
        const key = `${group.title}-${itemIndex}`;
        return {
          key,
          label: renderLabel(key, item.icon, item.label),
          onClick: () => handleClick(key, () => onApply(item.label)),
        };
      }),
    }));
  }, [modification, onApply, renderLabel, handleClick, callbacks]);

  return (
    <div className='min-w-[270px]'>
      <Menu className='overflow-auto' items={menuItems} mode='vertical' selectable={false} />
    </div>
  );
};

export default Promts;
