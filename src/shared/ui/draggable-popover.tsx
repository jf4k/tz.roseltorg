import React, { useState, useLayoutEffect, useEffect, useCallback, useRef } from 'react';
import { theme } from 'antd';

interface Position {
  x: number;
  y: number;
}

interface Props {
  className?: string;
  children: React.ReactNode;
  anchor?: React.RefObject<HTMLElement | null>;
  style?: React.CSSProperties;
}

export default function DraggablePopover({ className, children, anchor, style }: Props) {
  const { token } = theme.useToken();
  const popoverRef = useRef<HTMLDivElement>(null);

  const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [initialMousePosition, setInitialMousePosition] = useState<Position>({ x: 0, y: 0 });
  const [initialPosition, setInitialPosition] = useState<Position>({ x: 0, y: 0 });

  const clampPosition = useCallback((x: number, y: number) => {
    const popoverWidth = popoverRef.current?.offsetWidth || 0;
    const popoverHeight = popoverRef.current?.offsetHeight || 0;

    const clampedX = Math.min(Math.max(x, 0), window.innerWidth - popoverWidth);
    const clampedY = Math.min(Math.max(y, 0), window.innerHeight - popoverHeight);

    return { x: clampedX, y: clampedY };
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging) {
        e.preventDefault();

        const deltaMove = {
          x: e.clientX - initialMousePosition.x,
          y: e.clientY - initialMousePosition.y,
        };

        const newX = initialPosition.x + deltaMove.x;
        const newY = initialPosition.y + deltaMove.y;

        setPosition(clampPosition(newX, newY));
      }
    },
    [isDragging, initialMousePosition, initialPosition, clampPosition]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  useLayoutEffect(() => {
    if (anchor?.current) {
      const rect = anchor.current.getBoundingClientRect();
      const initialX = rect.left + rect.width / 2;
      const initialY = rect.bottom;

      setPosition(clampPosition(initialX, initialY));
    }
  }, [anchor, clampPosition]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    setIsDragging(true);
    setInitialMousePosition({ x: e.clientX, y: e.clientY });
    setInitialPosition({ x: position.x, y: position.y });
  };

  return (
    <div
      ref={popoverRef}
      style={{
        position: 'fixed',
        zIndex: token.Popover?.zIndexPopup || 1000,
        backgroundColor: token.colorBgElevated,
        borderRadius: token.borderRadiusLG,
        boxShadow: token.boxShadowSecondary,
        transform: `translate(-50%, 0)`,
        cursor: isDragging ? 'grabbing' : 'grab',
        left: `${position.x}px`,
        top: `${position.y}px`,
        userSelect: 'none',
        touchAction: 'none',
        ...style,
      }}
      className={className}
      onMouseDown={handleMouseDown}
    >
      {children}
    </div>
  );
}
