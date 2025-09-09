import { useCallback } from 'react';
import cn from 'classnames';
import type { IService } from '@api';
import { Chapters } from '../components/chapters';
import type { ReducerAction } from '../reducer/types';

type Props = {
  tableId: string;
  mainData: IService[];
  additionalData: IService[];
  dispatch: React.Dispatch<ReducerAction>;
  className?: string;
};

export function ServicesContainer({
  tableId,
  mainData = [],
  additionalData = [],
  dispatch,
  className,
}: Props) {
  const handleSelectService = useCallback(
    (id: string, newService: IService) => {
      dispatch({ type: 'replace_service', payload: { id, newService, tableId } });
    },
    [dispatch, tableId]
  );

  const handleDragService = useCallback(
    (fromIndex: number, toIndex: number) => {
      const updated = [...mainData];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      dispatch({ type: 'reorder_services', payload: { services: updated, tableId } });
    },
    [mainData, dispatch, tableId]
  );

  const handleServiceRemove = useCallback(
    (id: string) => {
      dispatch({ type: 'remove_service', payload: { id, tableId } });
    },
    [dispatch, tableId]
  );

  const handleServiceChange = useCallback(
    (id: string, key: keyof IService, value: string | number) => {
      dispatch({
        type: 'update_service',
        payload: { id, key, value, tableId },
      });
    },
    [dispatch, tableId]
  );

  const handleAddService = useCallback(
    (service: IService, afterId: string | null) => {
      const updated = [...mainData];
      if (afterId === null) {
        updated.unshift(service);
      } else {
        const idx = updated.findIndex((s) => s.id === afterId);
        if (idx !== -1) updated.splice(idx + 1, 0, service);
        else updated.push(service);
      }
      dispatch({ type: 'reorder_services', payload: { services: updated, tableId } });
    },
    [mainData, dispatch, tableId]
  );

  return (
    <div className={cn('w-full', className)}>
      <Chapters<IService>
        services
        mainItems={mainData}
        additionalItems={additionalData}
        onDrag={handleDragService}
        onAddItem={handleAddService}
        onRemove={handleServiceRemove}
        onChange={handleServiceChange}
        onSelectItem={handleSelectService}
      />
    </div>
  );
}
