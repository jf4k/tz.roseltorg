import { useMemo } from 'react';
import { CheckCircle, FileText } from 'lucide-react';
import type { ProgressVariant } from '../types';
import type { ProgressItem } from './types';
import { sortItems, updateStates } from './utils';
import cl from './items.module.scss';

type Props = {
  mode?: ProgressVariant;
  items?: ProgressItem[];
  progress: number;
};

export const ProgressItems = ({ mode = 'steps', items = [], progress }: Props) => {
  const sorted = useMemo(() => sortItems(items), [items]);
  const list = useMemo(() => updateStates(sorted, progress), [sorted, progress]);

  const renderItem = (item: ProgressItem) => {
    if (item.hidden) return null;

    const icon = item.state === 'completed' ? <CheckCircle /> : item.icon || <FileText />;

    return (
      <div key={item.id} className={cl.item} data-state={item.state}>
        <div className={cl.icon}>{icon}</div>

        <div>
          <h5>{item.title}</h5>
          <p>{item.description}</p>
        </div>
      </div>
    );
  };

  if (!list.length) return null;

  return <div className={mode === 'steps' ? cl.steps : cl.tips}>{list.map(renderItem)}</div>;
};
