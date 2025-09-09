import { Checkbox, Flex } from 'antd';

type Props = {
  isSelected: boolean | undefined;
  onChange: (isSelected: boolean) => void;
};

export default function CheckboxCell({ isSelected, onChange }: Props) {
  return (
    <Flex justify='center' align='center' style={{ height: '100%', cursor: 'pointer' }}>
      <Checkbox checked={isSelected} onChange={() => onChange(!isSelected)} />
    </Flex>
  );
}
