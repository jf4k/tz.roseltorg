import { useEffect, useMemo, useState } from 'react';
import { AutoComplete } from 'antd';
import { LucideChevronDown } from 'lucide-react';

type Option = { label: string; value: string };

type Props = {
  initialValue: string;
  options: Option[];
  onChange: (newValue: string) => void;
  chevron?: boolean;
  className?: string;
};

export default function SelectCell({ initialValue, options, onChange, chevron, className }: Props) {
  const [value, setValue] = useState(initialValue);

  const filteredOptions = useMemo(() => {
    const map = (option: Option) => ({ value: option.label, label: option.label });

    if (!value || value === initialValue) return options.map(map);

    return options.filter((opt) => opt.label.toLowerCase().includes(value.toLowerCase())).map(map);
  }, [options, value, initialValue]);

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  const handleChange = (newValue: string) => {
    setValue(newValue);

    if (newValue !== initialValue) {
      onChange(newValue);
    }
  };

  return (
    <AutoComplete
      variant='borderless'
      className={`w-full h-full min-h-[var(--height-table-th)] px-2 ${className}`}
      value={value}
      // open={true}
      options={filteredOptions}
      onSearch={setValue}
      onSelect={handleChange}
      onBlur={() => handleChange(value)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') handleChange(value);
        if (e.key === 'Escape') handleChange(initialValue);
      }}
      suffixIcon={chevron ? <LucideChevronDown size={16} /> : null}
      placeholder='Введите значение'
      filterOption={false}
    />
  );
}
