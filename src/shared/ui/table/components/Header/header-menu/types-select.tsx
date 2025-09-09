import type { JSX, Dispatch, SetStateAction } from 'react';
import type { TableAction } from '../../../types';
import { DataTypes } from '../../../constants';
import TypeIcon from './type-icon';
import { shortId } from '@utils';

function getLabel(type: string): string {
  return type.charAt(0).toUpperCase() + type.slice(1);
}

interface Props {
  popper: {
    attributes: Record<string, { [key: string]: string } | undefined>;
    styles: Record<string, React.CSSProperties>;
  };
  popperRef: Dispatch<SetStateAction<HTMLElement | null>>;
  dispatch: Dispatch<TableAction>;
  setShowTypeMenu: (visible: boolean) => void;
  onClose: () => void;
  columnId: string | number;
}

export function TypesSelect({
  popper,
  columnId,
  onClose,
  popperRef,
  dispatch,
  setShowTypeMenu,
}: Props) {
  const types: {
    type: string;
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
    icon: JSX.Element;
    label: string;
  }[] = [
    {
      type: DataTypes.SELECT,
      onClick: () => {
        dispatch({ type: 'update_column_type', columnId, dataType: DataTypes.SELECT });
        onClose();
      },
      icon: <TypeIcon dataType={DataTypes.SELECT} />,
      label: getLabel(DataTypes.SELECT),
    },
    {
      type: DataTypes.TEXT,
      onClick: () => {
        dispatch({ type: 'update_column_type', columnId, dataType: DataTypes.TEXT });
        onClose();
      },
      icon: <TypeIcon dataType={DataTypes.TEXT} />,
      label: getLabel(DataTypes.TEXT),
    },
    {
      type: DataTypes.NUMBER,
      onClick: () => {
        dispatch({ type: 'update_column_type', columnId, dataType: DataTypes.NUMBER });
        onClose();
      },
      icon: <TypeIcon dataType={DataTypes.NUMBER} />,
      label: getLabel(DataTypes.NUMBER),
    },
  ];

  return (
    <div
      className='shadow-5 bg-white border-radius-md list-padding'
      ref={popperRef}
      onMouseEnter={() => setShowTypeMenu(true)}
      onMouseLeave={() => setShowTypeMenu(false)}
      {...popper.attributes.popper}
      style={{
        ...popper.styles.popper,
        width: 200,
        backgroundColor: 'white',
        zIndex: 4,
      }}
    >
      {types.map((type) => (
        <button className='sort-button' onClick={type.onClick} key={shortId()}>
          <span className='svg-icon svg-text'>{type.icon}</span>
          {type.label}
        </button>
      ))}
    </div>
  );
}

export default TypesSelect;
