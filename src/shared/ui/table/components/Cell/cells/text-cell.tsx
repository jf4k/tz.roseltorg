import { useEffect, useState } from 'react';
import ContentEditable, { type ContentEditableEvent } from 'react-contenteditable';
//todo change to EditableTag
type Props = {
  initialValue: string | number;
  onChange: (value: string) => void;
};

export default function TextCell({ initialValue, onChange }: Props) {
  const [value, setValue] = useState<{ value: string; update: boolean }>({
    value: initialValue?.toString() || '',
    update: false,
  });

  function handleChange(e: ContentEditableEvent) {
    setValue({ value: e.target.value, update: false });
  }

  function onBlur() {
    setValue((old) => ({ value: old.value, update: true }));
  }

  useEffect(() => {
    setValue({ value: initialValue?.toString() || '', update: false });
  }, [initialValue]);

  useEffect(() => {
    if (value.update) {
      onChange(value.value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value.update, onChange]);

  return (
    <ContentEditable
      html={value.value}
      onChange={handleChange}
      onBlur={onBlur}
      className='data-input'
    />
  );
}
