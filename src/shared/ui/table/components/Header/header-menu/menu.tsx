import React, { useState, useEffect } from 'react';
import { Input } from 'antd';
import { usePopper } from 'react-popper';
import { shortId } from '@utils';
import TypeIcon from './type-icon';
import TypesSelect from './types-select';
import * as actions from './actions';
import type { MenuProps } from './types';

export function Menu({
  label,
  popper,
  dataType,
  columnId,
  popperRef,
  setSortBy,
  dispatch,
  setShowMenu,
}: MenuProps) {
  const [inputRef, setInputRef] = useState<HTMLInputElement | null>(null);
  const [header, setHeader] = useState(label);
  const [typeReferenceElement, setTypeReferenceElement] = useState<HTMLElement | null>(null);
  const [typePopperElement, setTypePopperElement] = useState<HTMLElement | null>(null);
  const typePopper = usePopper(typeReferenceElement, typePopperElement, {
    placement: 'right',
    strategy: 'fixed',
  });
  const [showTypeMenu, setShowTypeMenu] = useState(false);

  function onTypeMenuClose() {
    setShowTypeMenu(false);
    setShowMenu(false);
  }

  useEffect(() => setHeader(label), [label]);

  useEffect(() => {
    if (inputRef) {
      inputRef.focus();
      inputRef.select();
    }
  }, [inputRef]);

  const buttons = actions.getMenuButtons({ columnId, dispatch, setShowMenu, setSortBy }, header);

  function handleColumnNameChange(e: React.ChangeEvent<HTMLInputElement>) {
    setHeader(e.target.value);
  }

  return (
    <div
      ref={popperRef}
      style={{ ...popper.styles.popper, zIndex: 10 }}
      {...(popper.attributes.popper ?? {})}
    >
      <div className='bg-white shadow-5 border-radius-md' style={{ width: 240 }}>
        <div
          style={{
            paddingTop: '0.75rem',
            paddingLeft: '0.75rem',
            paddingRight: '0.75rem',
          }}
        >
          <div className='is-fullwidth' style={{ marginBottom: 12 }}>
            <Input
              type='text'
              value={header}
              ref={(input) => setInputRef(input ? (input.input as HTMLInputElement) : null)}
              onChange={handleColumnNameChange}
              onBlur={(e) => actions.handleColumnNameBlur(e, { columnId, dispatch }, header)}
              onKeyDown={(e) =>
                actions.handleColumnNameKeyDown(e, { columnId, dispatch, setShowMenu }, header)
              }
            />
          </div>
          <span className='font-medium text-transform-uppercase'>Тип данных</span>
        </div>
        <div className='list-padding'>
          <button
            className='sort-button'
            type='button'
            onMouseEnter={() => setShowTypeMenu(true)}
            onMouseLeave={() => setShowTypeMenu(false)}
            ref={setTypeReferenceElement}
          >
            <span className='svg-icon svg-text'>
              <TypeIcon dataType={dataType} />
            </span>
            <span className='text-transform-capitalize'>{dataType}</span>
          </button>
          {showTypeMenu && (
            <TypesSelect
              popper={typePopper}
              popperRef={setTypePopperElement}
              onClose={onTypeMenuClose}
              setShowTypeMenu={setShowTypeMenu}
              columnId={columnId}
              dispatch={dispatch}
            />
          )}
        </div>
        <div style={{ borderTop: `2px solid var(--color-border)` }} />
        <div className='list-padding'>
          {buttons.map((button) => (
            <button
              type='button'
              className='sort-button'
              onMouseDown={button.onClick}
              key={shortId()}
            >
              <span className='svg-icon svg-text' style={{ marginRight: 8 }}>
                {button.icon}
              </span>
              {button.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Menu;
