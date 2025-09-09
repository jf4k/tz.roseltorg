import { Trash2 } from 'lucide-react';
import { Tooltip } from 'antd';

type Props = {
  onClick: () => void;
};

export default function DeleteCell({ onClick }: Props) {
  return (
    <Tooltip title={<small>Удалить</small>}>
      <span
        className='svg-icon svg-gray'
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <Trash2 style={{ top: 0, height: 19 }} strokeWidth={1.6} />
      </span>
    </Tooltip>
  );
}
