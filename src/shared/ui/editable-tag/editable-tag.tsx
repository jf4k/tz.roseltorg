import React, { useRef, useEffect, type JSX, type CSSProperties, useCallback } from 'react';
import { useDebounce } from '@hooks/use-debounce';
import { focusNextElement } from '@utils';
import { Markup } from './utils';

type EditableTagProps = {
  as?: keyof JSX.IntrinsicElements;
  html: string;
  className?: string;
  readOnly?: boolean;
  defaultStyle?: CSSProperties;
  num?: number;
  enterMovesFocus?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onMouseOver?: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (e: React.MouseEvent<HTMLElement>) => void;
  onInputStart?: () => void;
  onChange?: (value: string) => void;
  style?: CSSProperties;
};

const EditableTag = React.forwardRef<HTMLElement, EditableTagProps>(
  (
    {
      as = 'div',
      html,
      className,
      defaultStyle,
      readOnly = false,
      num,
      enterMovesFocus,
      onBlur,
      onFocus,
      onMouseOver,
      onMouseLeave,
      onChange,
      onInputStart,
      style,
      ...rest
    },
    ref
  ) => {
    const innerRef = useRef<HTMLElement>(null);
    const hasTyped = useRef(false);
    const editing = useRef(false);

    const combinedRef = useCallback(
      (node: HTMLElement | null) => {
        innerRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
      },
      [ref]
    );

    const debouncedChange = useDebounce(() => {
      if (!innerRef.current) return;
      const formatted = Markup.text(innerRef.current.innerHTML, num, true);

      onChange?.(formatted);
    }, 500);

    const debouncedFormat = useDebounce(() => {
      if (!innerRef.current || editing.current) return;
      const formatted = Markup.html(html, num);

      if (innerRef.current.innerHTML !== formatted) {
        innerRef.current.innerHTML = formatted;
      }
    }, 100);

    useEffect(() => {
      debouncedFormat();
    }, [html, num, debouncedFormat]);

    const handleInput = useCallback(() => {
      if (readOnly || !innerRef.current) return;

      if (!hasTyped.current) {
        hasTyped.current = true;
        onInputStart?.();
      }

      debouncedChange();
    }, [readOnly, onInputStart, debouncedChange]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLElement>) => {
        if (readOnly || !innerRef.current) return;

        if (e.key === 'Enter' && (e.shiftKey || e.metaKey || enterMovesFocus)) {
          e.preventDefault();
          focusNextElement(e.currentTarget, '[contenteditable="true"]');
        }
      },
      [readOnly, enterMovesFocus]
    );

    const handleFocus = useCallback(() => {
      if (readOnly) return;
      editing.current = true;
      onFocus?.();
    }, [readOnly, onFocus]);

    const handleBlur = useCallback(() => {
      if (!innerRef.current) return;

      debouncedChange();

      editing.current = false;
      debouncedFormat();

      if (readOnly) return;
      onBlur?.();
    }, [readOnly, onBlur, debouncedChange, debouncedFormat]);

    const baseStyles: CSSProperties = {
      outline: 'none',
      cursor: readOnly ? 'default' : 'text',
    };

    const appliedDefaultStyle = as === 'div' ? defaultStyle : {};

    return React.createElement(as, {
      ...rest,
      className,
      contentEditable: !readOnly,
      suppressContentEditableWarning: true,
      style: { ...baseStyles, ...appliedDefaultStyle, ...style },
      ref: combinedRef,
      onBlur: handleBlur,
      onInput: handleInput,
      onFocus: handleFocus,
      onKeyDown: handleKeyDown,
      onMouseOver,
      onMouseLeave,
    });
  }
);

export default EditableTag;
