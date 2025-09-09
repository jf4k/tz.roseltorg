import { ArrowUp, Undo2, Redo2 } from 'lucide-react';
import { FloatButton } from 'antd';
import { useHistory } from '@store';
// import { useHotkey } from '@hooks/use-hotkey';

export const Controls = () => {
  const { canUndo, canRedo, undo, redo } = useHistory();

  const cn = (available: boolean) => (available ? '' : 'disabled');

  // useHotkey([
  //   { key: 'ctrl+z', handler: undo },
  //   { key: 'ctrl+y', handler: redo },
  // ]);

  return (
    <FloatButton.Group className='flex flex-row gap-4'>
      <FloatButton
        tooltip='Отменить'
        icon={<Undo2 size={17} />}
        onClick={undo}
        className={cn(canUndo)}
      />

      <FloatButton
        tooltip='Восстановить'
        icon={<Redo2 size={17} />}
        onClick={redo}
        className={cn(canRedo)}
      />

      <FloatButton.BackTop
        icon={<ArrowUp size={17} />}
        visibilityHeight={0}
        tooltip='Наверх'
        className='ml-2'
      />
    </FloatButton.Group>
  );
};

export default Controls;
