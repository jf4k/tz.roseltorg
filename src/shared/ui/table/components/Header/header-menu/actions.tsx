import type { MenuButton, MenuProps } from './types';
import { ArrowDown, ArrowUp, ArrowLeft, ArrowRight, Trash2 } from 'lucide-react';

export const getMenuButtons = (
  props: Pick<MenuProps, 'columnId' | 'dispatch' | 'setShowMenu' | 'setSortBy'>,
  label: string
): MenuButton[] => {
  const { columnId, dispatch, setShowMenu, setSortBy } = props;

  return [
    {
      onClick: () => {
        dispatch({ type: 'update_column_header', columnId, label });
        setSortBy([{ id: columnId, desc: false }]);
        setShowMenu(false);
      },
      icon: <ArrowUp />,
      label: 'По возрастанию',
    },
    {
      onClick: () => {
        dispatch({ type: 'update_column_header', columnId, label });
        setSortBy([{ id: columnId, desc: true }]);
        setShowMenu(false);
      },
      icon: <ArrowDown />,
      label: 'По убыванию',
    },
    {
      onClick: () => {
        dispatch({ type: 'update_column_header', columnId, label });
        dispatch({ type: 'add_column_to_left', columnId, focus: false });
        setShowMenu(false);
      },
      icon: <ArrowLeft />,
      label: 'Создать колонку слева',
    },
    {
      onClick: () => {
        dispatch({ type: 'update_column_header', columnId, label });
        dispatch({ type: 'add_column_to_right', columnId, focus: false });
        setShowMenu(false);
      },
      icon: <ArrowRight />,
      label: 'Создать колонку справа',
    },
    {
      onClick: () => {
        dispatch({ type: 'delete_column', columnId });
        setShowMenu(false);
      },
      icon: <Trash2 />,
      label: 'Удалить',
    },
  ];
};

export const handleColumnNameKeyDown = (
  e: React.KeyboardEvent<HTMLInputElement>,
  props: Pick<MenuProps, 'columnId' | 'dispatch' | 'setShowMenu'>,
  label: string
) => {
  if (e.key === 'Enter') {
    props.dispatch({ type: 'update_column_header', columnId: props.columnId, label });
    props.setShowMenu(false);
  }
};

export const handleColumnNameBlur = (
  e: React.FocusEvent<HTMLInputElement>,
  props: Pick<MenuProps, 'columnId' | 'dispatch'>,
  label: string
) => {
  e.preventDefault();
  props.dispatch({ type: 'update_column_header', columnId: props.columnId, label });
};
