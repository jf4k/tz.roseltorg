import React from 'react';
import { Typography } from 'antd';
import Asterisk from '@ui/asterisk';

type Props = {
  empty?: boolean;
};

export const Header = ({ empty = true }: Props) => {
  const title = (
    <Typography.Title level={3} className={empty ? 'text-center' : ''}>
      Спецификация
    </Typography.Title>
  );

  const tooltip = (
    <ul className='flex flex-col gap-2.5'>
      <li>
        <kbd>Ctrl</kbd> — выделить или снять выделение с отдельной ячейки.
      </li>
      <li>
        <kbd>Shift</kbd> — выделить диапазон ячеек в одной колонке.
      </li>

      <li>
        <kbd>Ctrl + Delete</kbd> — очистить выделенные ячейки.
      </li>
      <li>
        <kbd>Esc</kbd> — снять все выделения.
      </li>
    </ul>
  );

  if (empty) return title;

  return <Asterisk tooltip={tooltip}>{title}</Asterisk>;
};

export default Header;
