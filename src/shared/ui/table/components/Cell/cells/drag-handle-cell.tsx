import { GripVertical } from 'lucide-react';
import { Flex, Tooltip } from 'antd';

export default function DragHandleCell() {
  return (
    <Tooltip title={<small>Перетащить</small>}>
      <Flex
        align='center'
        justify='center'
        style={{
          cursor: 'move',
          textAlign: 'center',
          width: '100%',
          height: '100%',
        }}
      >
        <GripVertical size={17} color='gray' style={{ touchAction: 'none' }} />
      </Flex>
    </Tooltip>
  );
}
