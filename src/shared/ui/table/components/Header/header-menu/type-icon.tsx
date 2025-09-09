import type { JSX } from 'react';
import { DataTypes } from '../../../constants';
import { CheckSquare, AlignJustify } from 'lucide-react';

type Props = {
  dataType: string;
};

const size = 18;
const iconMap: Record<string, JSX.Element> = {
  [DataTypes.NUMBER]: <AlignJustify size={size} />,
  [DataTypes.TEXT]: <AlignJustify size={size} />,
  [DataTypes.SELECT]: <CheckSquare size={size} />,
};

export default function TypeIcon({ dataType }: Props) {
  return iconMap[dataType] || null;
}
