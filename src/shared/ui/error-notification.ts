import { Button, notification } from 'antd';
import React from 'react';

export const showErrorNotification = (errorMessage: string) => {
  notification.error({
    message: 'Ошибка',
    description: errorMessage,
    duration: 0,
    actions: React.createElement(
      Button,
      {
        type: 'primary',
        size: 'middle',
        onClick: () => (window.location.href = '/'),
      },
      'Перезагрузить страницу'
    ),
  });
};
