import { Plus } from 'lucide-react';
import { Tooltip } from 'antd';

type Props = {
  onClick: () => void;
};

export default function PlusCell({ onClick }: Props) {
  return (
    <Tooltip title={<small>Новая строка</small>}>
      <span
        className='svg-icon svg-gray'
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
        }}
      >
        <Plus style={{ top: 0 }} size={15} />
      </span>
    </Tooltip>
  );
}
