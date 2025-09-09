import React, { useEffect, useRef, useState } from 'react';
import { theme, Popover } from 'antd';
import { Promts } from './promts';
import Sender from '@ui/sender';
import EditableTag from '@ui/editable-tag';
import clsx from 'clsx';

type Props = {
  explanation?: string;
  modification?: boolean;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onApply: (promt: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
  onBlur?: React.FocusEventHandler<HTMLDivElement>;
};

export const PromtWrapper = ({
  visible,
  children,
}: {
  visible: boolean;
  children: React.ReactNode;
  maxHeight?: string;
}) => {
  return (
    <div
      className={clsx(
        'transition-all duration-300 ease-in-out',
        visible ? 'opacity-100 max-h-screen' : 'opacity-0 max-h-0 overflow-hidden'
      )}
      style={{
        minHeight: visible ? 'auto' : '0px',
      }}
    >
      {children}
    </div>
  );
};

export const Promt = ({
  explanation,
  modification,
  style,
  disabled,
  className,
  onBlur,
  onApply,
  onConfirm,
  onCancel,
}: Props) => {
  const { token } = theme.useToken();
  const [loading, setLoading] = useState(false);
  const [promtMessage, setPromtMessage] = useState('');

  const handleSetPromtMessage = (promt: string) => {
    if (!promt.length) return;
    setPromtMessage(promt);
  };

  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (container.current) {
      container.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [container]);

  const handleApply = async (promt?: string) => {
    setLoading(true);
    await Promise.resolve(onApply(promt || '')).finally(() => setLoading(false));
    setPromtMessage('');
  };

  return (
    <div ref={container} className={clsx('w-full my-6', className)} onBlur={onBlur} style={style}>
      <Popover
        open
        trigger='click'
        placement='leftBottom'
        arrow={false}
        getPopupContainer={() => container.current || document.body}
        content={
          <Promts
            modification={modification}
            onApply={handleApply}
            onConfirm={onConfirm}
            onCancel={onCancel}
            onTryAgain={() => handleApply('')}
          />
        }
      >
        <div className='flex flex-col gap-6'>
          {explanation && (
            <EditableTag
              className='py-3 px-4 rounded-md'
              html={explanation}
              style={{
                width: '100%',
                maxWidth: '100%',
                lineHeight: 1.8,
                boxShadow: token.boxShadowSecondary,
              }}
              readOnly
            />
          )}

          <Sender
            size='sm'
            loading={loading}
            text={promtMessage}
            disabled={disabled}
            setText={handleSetPromtMessage}
            onSubmit={() => handleApply(promtMessage)}
            placeholder={loading ? 'Думает...' : 'Что улучшить?'}
            focusOnMount
          />
        </div>
      </Popover>
    </div>
  );
};
