import React, { useCallback, useState } from 'react';
import { Button, message } from 'antd';
import cn from 'classnames';
import { BookOpen, X } from 'lucide-react';
import { useStore } from '@store';
import Records from './records';
import Guides from './guides';

type Props = {
  style?: React.CSSProperties;
  initialized: boolean;
  cancelable?: boolean;
  className?: string;
  creationButton?: boolean;
};

type LoadingId = 'download';

const Tools = ({
  style,
  initialized,
  cancelable = false,
  className,
  creationButton = false,
}: Props) => {
  const { content, current, records, dispatch } = useStore();
  const [loadingId, setLoadingId] = useState<LoadingId | null>(null);

  const onCreate = useCallback(() => {
    try {
      dispatch({ type: 'new_record' });
    } catch (err) {
      console.error(err);
      message.error('Ошибка при создании ТЗ');
    }
  }, [dispatch]);

  const onSelect = useCallback(
    (id: string) => {
      try {
        dispatch({ type: 'select_record', payload: id });
      } catch (err) {
        console.error(err);
        message.error('Ошибка при выборе ТЗ');
      }
    },
    [dispatch]
  );

  const onRemove = useCallback(
    async (id: string) => {
      try {
        await dispatch({ type: 'remove_record', payload: id });
        message.success('ТЗ успешно удалено');
      } catch (err) {
        console.error(err);
        message.error('Ошибка при удалении ТЗ');
      }
    },
    [dispatch]
  );

  const onRemoveAll = useCallback(async () => {
    try {
      await dispatch({ type: 'remove_records' });
      message.success('История успешно очищена');
    } catch (err: any) {
      if (err.message === 'not confirmed') {
        return;
      }
      console.error(err.message);
      message.error('Ошибка при очистке истории');
    }
  }, [dispatch]);

  const onDuplicate = useCallback(
    async (id: string) => {
      try {
        await dispatch({ type: 'duplicate_record', payload: id });
        message.success('ТЗ успешно дублировано');
      } catch (err) {
        console.error(err);
        message.error('Ошибка при дублировании ТЗ');
      }
    },
    [dispatch]
  );

  const onDownload = useCallback(async () => {
    if (!current) {
      message.info('Нет актуальных данных для экспорта');
      return;
    }

    // setLoadingId('download');

    try {
      await dispatch({ type: 'download', payload: current });

      message.success('Файл успешно загружен');
    } catch (error) {
      const msg = 'Ошибка при экспорте файла';
      message.error(msg);
      console.error(msg, error);
    } finally {
      setLoadingId(null);
    }
  }, [current, dispatch]);

  const onCancel = useCallback(() => {
    window.location.href = '/';
  }, []);

  return (
    <div
      className={cn(
        'flex items-center justify-between gap-8 px-5 py-2.5 b-b-solid b-b-[var(--color-border-1)] z-100 bg-white',
        className
      )}
      style={style}
    >
      <div className='flex items-center'>
        <div className='cursor-pointer h-7 mr-4' onClick={onCreate}>
          <img src='/images/logo.svg' alt='logo' className='h-full' />
        </div>

        {creationButton && (
          <Button color='default' variant='link' className='text-lg ml-1' onClick={onCreate}>
            Новое ТЗ
          </Button>
        )}

        {records.length > 0 && initialized && (
          <Records
            current={current}
            records={records}
            onSelect={onSelect}
            onRemove={onRemove}
            onRemoveAll={onRemoveAll}
            onDuplicate={onDuplicate}
          >
            <Button color='default' variant='link' className='text-lg'>
              История {creationButton ? '' : 'ТЗ'}
            </Button>
          </Records>
        )}
      </div>

      <div className='flex items-center'>
        {content && initialized && (
          <Button
            color='default'
            type='link'
            variant='link'
            // shape='round'
            onClick={onDownload}
            className='text-lg'
            loading={loadingId === 'download'}
          >
            Экспорт
          </Button>
        )}

        <Guides>
          <Button
            color='default'
            variant='link'
            icon={<BookOpen size={18} className='mt-1' />}
          ></Button>
        </Guides>

        {cancelable && initialized && (
          <Button
            color='default'
            variant='link'
            onClick={onCancel}
            icon={<X size={22} className='mt-1 ml-2' />}
          />
        )}
      </div>
    </div>
  );
};

export default Tools;
