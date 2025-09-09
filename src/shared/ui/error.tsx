import { AlertTriangle, RefreshCw, RotateCw } from 'lucide-react';
import { Button, Typography } from 'antd';
import { useState } from 'react';
import cn from 'classnames';

interface Props {
  title?: string;
  message?: string;
  onRetry?: () => void;
  onReset?: () => void;
  className?: string;
}

type Loading = 'retry' | 'reset' | null;

const Error = ({
  title = 'Что-то пошло не так',
  message = 'Произошла непредвиденная ошибка. Попробуйте обновить страницу или обратитесь в поддержку.',
  onRetry,
  onReset,
  className,
}: Props) => {
  const [loading, setLoading] = useState<Loading>(null);

  const handleAction = (id: Loading, action: () => void) => {
    setLoading(id);
    Promise.resolve(action()).finally(() => {
      setLoading(null);
    });
  };

  return (
    <div className={cn('flex flex-col items-center justify-center text-center', className)}>
      {/* Иконка ошибки */}
      <div className='relative mb-6'>
        <div className='w-20 h-20 rounded-full bg-red-50 flex items-center justify-center'>
          <AlertTriangle className='w-10 h-10 text-red-500' />
        </div>
        <div className='absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center'>
          <span className='text-white text-xs font-bold'>!</span>
        </div>
      </div>

      {/* Заголовок */}
      <Typography.Title level={2} className='!mb-4 !text-gray-800'>
        {title}
      </Typography.Title>

      {/* Сообщение */}
      <Typography.Text className='text-gray-600 max-w-md mb-8 leading-relaxed'>
        {message}
      </Typography.Text>

      <div className='flex gap-3'>
        {onRetry && (
          <Button
            type='primary'
            icon={<RefreshCw className='size-4' />}
            onClick={() => handleAction('retry', onRetry)}
            loading={loading === 'retry'}
            className='flex items-center gap-2'
          >
            Попробовать снова
          </Button>
        )}

        {onReset && (
          <Button
            icon={<RotateCw className='size-4' />}
            onClick={() => handleAction('reset', onReset)}
            loading={loading === 'reset'}
            className='flex items-center gap-2'
          >
            Сбросить приложение
          </Button>
        )}
      </div>
    </div>
  );
};

export default Error;
