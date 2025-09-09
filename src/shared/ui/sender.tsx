import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { CloudUploadOutlined } from '@ant-design/icons';
import { Attachments, Sender, type AttachmentsProps } from '@ant-design/x';
import type { GetRef } from 'antd';
import clsx from 'clsx';
import { Mic, MoveRight } from 'lucide-react';

type Props = {
  label?: string;
  text: string;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  placeholder?: string;
  style?: React.CSSProperties;
  attachments?: AttachmentsProps['items'];
  onSubmit?: () => void;
  setText: (s: string) => void;
  setAttachments?: React.Dispatch<React.SetStateAction<AttachmentsProps['items']>>;
  focusOnMount?: boolean;
  className?: string;
};

const SenderInput = forwardRef<GetRef<typeof Sender> | null, Props>(
  (
    {
      label,
      text,
      style,
      loading,
      attachments,
      disabled,
      size,
      placeholder = 'Опишите задание текстом',
      setText,
      onSubmit,
      setAttachments,
      focusOnMount,
      className,
    },
    ref
  ) => {
    const senderRef = useRef<GetRef<typeof Sender>>(null);
    const attachmentsRef = useRef<GetRef<typeof Attachments>>(null);

    const [open, setOpen] = React.useState(false);

    useEffect(() => {
      if (focusOnMount) {
        senderRef.current?.focus();
      }
    }, [focusOnMount]);

    useImperativeHandle(ref, () => senderRef.current ?? ({} as GetRef<typeof Sender>));

    const senderHeader = (
      <Sender.Header
        title='Документы'
        open={open}
        classNames={{
          content: 'my-sender.header',
        }}
        onOpenChange={setOpen}
        forceRender
      >
        <Attachments
          ref={attachmentsRef}
          beforeUpload={() => false}
          items={attachments}
          onChange={({ fileList }) => setAttachments?.(fileList)}
          placeholder={(type) =>
            type === 'drop'
              ? { title: 'Перетащите файл сюда' }
              : {
                  icon: <CloudUploadOutlined />,
                  title: 'Загрузить файлы',
                  description: 'Нажмите или перетащите файлы в эту область для загрузки.',
                }
          }
          getDropContainer={() => senderRef.current?.nativeElement}
        />
      </Sender.Header>
    );

    return (
      <Sender
        ref={senderRef}
        header={senderHeader}
        className={clsx('flex items-center', size && `ant-sender-content-${size}`, className)}
        style={{ ...style }}
        value={text}
        readOnly={loading}
        disabled={disabled}
        placeholder={placeholder}
        onChange={setText}
        onPasteFile={(_, files) => {
          for (const file of files) {
            attachmentsRef.current?.upload(file);
          }
          setOpen(true);
        }}
        onSubmit={() => {
          setText('');
          if (setAttachments) setAttachments([]);
          onSubmit?.();
        }}
        actions={(_, info) => {
          const { SendButton, LoadingButton, SpeechButton } = info.components;

          return (
            <div className='flex items-center gap-2'>
              <SpeechButton
                type='default'
                variant='text'
                icon={<Mic size={18} />}
                disabled={loading || disabled}
              />

              {loading ? (
                <LoadingButton type='default' disabled size='small' />
              ) : (
                <SendButton
                  type='default'
                  shape='default'
                  icon={null}
                  disabled={disabled}
                  className={size === 'lg' ? 'text-lg px-7 h-40px' : ''}
                >
                  {label}
                  <MoveRight size={18} />
                </SendButton>
              )}
            </div>
          );
        }}
      />
    );
  }
);

export default SenderInput;
