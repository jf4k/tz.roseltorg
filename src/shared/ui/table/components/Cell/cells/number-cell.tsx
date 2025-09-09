import { useEffect, useState } from 'react';
import ContentEditable, { type ContentEditableEvent } from 'react-contenteditable';

//todo change to EditableTag

type Props = {
  initialValue: string | number;
  onChange: (value: string | number) => void;
};

export default function NumberCell({ initialValue, onChange }: Props) {
  const [value, setValue] = useState<{ value: string | number; update: boolean }>({
    value: initialValue,
    update: false,
  });

  function handleChange(e: ContentEditableEvent) {
    setValue({ value: e.target.value, update: false });
  }

  function onBlur() {
    setValue((old) => ({ value: old.value, update: true }));
  }

  useEffect(() => {
    setValue({ value: initialValue, update: false });
  }, [initialValue]);

  useEffect(() => {
    if (value.update) {
      onChange(value.value);
    }
  }, [value.update, value.value, onChange]);

  return (
    <div style={{ background: 'red', padding: '10px' }}>
      <ContentEditable
        html={value.value?.toString() || ''}
        onChange={handleChange}
        onBlur={onBlur}
        className={`data-input text-align-right`}
      />
    </div>
  );
}
