import React, { useMemo } from 'react';
import { Modal, Button, Typography, Flex } from 'antd';

interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  onClose: () => void;
}

export const PendingAiModal: React.FC<Props> = ({ open, onConfirm, onCancel, onClose }) => {
  const actions = useMemo(() => {
    return [
      {
        flex: '1',
        label: 'Подтвердить',
        onClick: onConfirm,
      },
      {
        flex: '1',
        label: 'Отменить',
        onClick: onCancel,
      },
      {
        flex: '1 0 100%',
        label: 'Закрыть',
        onClick: onClose,
      },
    ];
  }, [onConfirm, onCancel, onClose]);

  return (
    <Modal open={open} style={{ maxWidth: 400 }} footer={null} closeIcon={null} centered>
      <Flex vertical gap={14}>
        <Flex>
          <Typography.Title level={4} style={{ textAlign: 'center' }}>
            Хотите применить или отклонить ИИ-редактирование?
          </Typography.Title>
        </Flex>

        <Flex gap={8} justify='space-between' wrap='wrap'>
          {actions.map((action) => (
            <Flex flex={action.flex} key={action.label}>
              <Button color='default' variant='filled' block onClick={action.onClick}>
                {action.label}
              </Button>
            </Flex>
          ))}
        </Flex>
      </Flex>
    </Modal>
  );
};

export default PendingAiModal;
