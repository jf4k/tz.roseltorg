import { useState, useEffect } from 'react';
import { usePopper } from 'react-popper';
import { Plus } from 'lucide-react';
import type { ColumnInstance } from 'react-table';
import { Constants } from '../../constants';
import Menu, { TypeIcon } from './header-menu';
import type { HeaderProps, CustomColumnMeta } from './types';

export default function Header<T extends object>({ column, setSortBy, dispatch }: HeaderProps<T>) {
  const { id, created, label, dataType, getHeaderProps } = column as ColumnInstance<T> &
    CustomColumnMeta;

  const [showMenu, setShowMenu] = useState<boolean>(created || false);
  const [menuAnchorRef, setMenuAnchorRef] = useState<HTMLElement | null>(null);
  const [menuPopperRef, setMenuPopperRef] = useState<HTMLElement | null>(null);

  const headerMenuPopper = usePopper(menuAnchorRef, menuPopperRef, {
    placement: 'bottom',
    strategy: 'absolute',
  });

  useEffect(() => {
    if (created) {
      setShowMenu(true);
    }
  }, [created]);

  function getHeader() {
    const { key, ...restHeaderProps } = getHeaderProps();

    if (id === Constants.ADD_COLUMN_ID) {
      return (
        <div {...restHeaderProps} className='th noselect d-inline-block'>
          <div
            className='th-content d-flex justify-content-center'
            onClick={() =>
              dispatch?.({
                type: 'add_column_to_left',
                columnId: Constants.ADD_COLUMN_ID,
                focus: true,
              })
            }
          >
            <span className='svg-icon-sm svg-gray'>
              <Plus />
            </span>
          </div>
        </div>
      );
      // return <AddColumn dispatch={dispatch} getHeaderProps={getHeaderProps} />;
    }

    return (
      <>
        <div
          key={key}
          {...restHeaderProps}
          style={{ width: '100%' }}
          className='th noselect d-inline-block'
        >
          <button
            className='th-content'
            onClick={() => setShowMenu(true)}
            ref={setMenuAnchorRef}
            disabled // Функционал кнопки работает, в будущем можно включить кнопку
          >
            <TypeIcon dataType={dataType} />
            {label}
          </button>
        </div>

        {showMenu && <div className='overlay' onClick={() => setShowMenu(false)} />}

        {showMenu && setSortBy && dispatch && (
          <Menu
            columnId={id}
            label={label}
            dataType={dataType}
            popper={headerMenuPopper}
            setSortBy={setSortBy}
            dispatch={dispatch}
            popperRef={setMenuPopperRef}
            setShowMenu={setShowMenu}
          />
        )}
      </>
    );
  }

  return getHeader();
}
