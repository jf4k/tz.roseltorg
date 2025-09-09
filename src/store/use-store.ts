import { useSnapshot } from 'valtio';
import { store, records, history } from './store';

const useCast = <T extends object>(state: T): T => {
  return useSnapshot(state) as T;
};

export const useStore = () => {
  const snap = useCast(store);
  const recordsSnap = useCast(records);

  return {
    message: snap.message,
    loading: snap.loading,
    initialized: snap.initialized,
    current: recordsSnap.current || undefined,
    content: recordsSnap.content || undefined,
    records: recordsSnap.records,
    dispatch: store.dispatch.bind(store),
  };
};

const undo = () => store.dispatch({ type: 'undo' });
const redo = () => store.dispatch({ type: 'redo' });

export const useHistory = () => {
  const recordsSnap = useCast(records);

  return {
    canUndo: history.canUndo(recordsSnap.current),
    canRedo: history.canRedo(recordsSnap.current),
    undo,
    redo,
  };
};

export type IDispatch = ReturnType<typeof useStore>['dispatch'];
