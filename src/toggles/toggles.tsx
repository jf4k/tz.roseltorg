import { useSnapshot } from 'valtio';
import { Modal, List, Switch, Typography } from 'antd';
import { toggles } from './store';
import useHotkeys from '@hooks/use-hotkeys';

type Props = {
  hotkey?: string; // e.g. Ctrl+Shift+P
};

export const Toggles = ({ hotkey = 'ctrl+shift+p' }: Props) => {
  const { open, items, setOpen, setItem } = useSnapshot(toggles);

  useHotkeys([{ key: hotkey, handler: () => setOpen(!open) }]);

  return (
    <Modal
      open={open}
      onCancel={() => setOpen(false)}
      onOk={() => setOpen(false)}
      title='Фича‑тогглы'
      footer={null}
    >
      <List
        dataSource={Object.keys(items).filter((it) => !items[it].hidden)}
        renderItem={(it) => (
          <List.Item
            actions={[
              <Switch key='s' checked={items[it].enabled} onChange={(v) => setItem(it, v)} />,
            ]}
          >
            <List.Item.Meta
              title={<Typography.Text>{items[it].name}</Typography.Text>}
              description={items[it].desc}
            />
          </List.Item>
        )}
      />
    </Modal>
  );
};

export default Toggles;
