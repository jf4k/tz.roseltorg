import { useCallback, useEffect, useRef, useState } from 'react';
import EditableTag from '@ui/editable-tag';
import Diff from '@models/diff';

type Props = {
  id: string;
  desc: string;
  newDesc?: string;
  num?: number;
  disabled?: boolean;
  onChange: (val: string) => void;
  setPendingDesc?: (val: string) => void;
};

export const Description = ({
  id,
  desc,
  onChange,
  disabled,
  num,
  newDesc,
  setPendingDesc,
  ...rest
}: Props) => {
  const [diffHtml, setDiffHtml] = useState<string>('');
  const diffContainer = useRef<HTMLDivElement>(null);

  const handleToggle = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const target = e.target;
      const container = diffContainer.current;

      if (!container || !(target instanceof Element)) return;

      Diff.toggle(container)(target);

      const pendingDescription = Diff.text(container);
      setPendingDesc?.(pendingDescription);
    },
    [setPendingDesc]
  );

  useEffect(() => {
    if (!newDesc) return;

    const html = Diff.diff(desc, newDesc);
    setDiffHtml(html);
  }, [newDesc, desc]);

  if (newDesc) {
    return (
      <div
        className='pt-0 p-3'
        data-diff-container={id}
        ref={diffContainer}
        dangerouslySetInnerHTML={{ __html: diffHtml }}
        onClick={handleToggle}
      />
    );
  }

  return (
    <EditableTag
      html={desc}
      onChange={onChange}
      readOnly={disabled}
      className='chapter-description'
      num={num}
      {...rest}
    />
  );
};
