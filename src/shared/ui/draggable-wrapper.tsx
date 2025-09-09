import React from 'react';

export const DraggableWrapper = React.forwardRef<
  HTMLDivElement,
  { style: React.CSSProperties; children: React.ReactNode }
>(({ style, children, ...props }, ref) => (
  <div ref={ref} style={style} {...props}>
    {children}
  </div>
));
export default DraggableWrapper;
