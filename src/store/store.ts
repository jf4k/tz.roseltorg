import { proxy, subscribe } from 'valtio';
import type { IContent } from '@api';
import History from '@models/history';
import Storage from '@models/storage';
import type { Action } from './types';
import { debounce } from '@utils';
import docx from './services/docx';
import records from './services/records';
import { toggles } from '@toggles';

type StorageData = {
  records: typeof records.records;
  current: typeof records.current;
};

const storage = new Storage<Record<'data', StorageData>>({
  name: 'rsg-storage',
  storeName: 'rsg',
});

export { records };

export const history = proxy(new History<IContent>(20));

export const store = proxy({
  message: '',
  loading: false,
  initialized: false,

  setMessage(message: string, loading = false) {
    this.loading = loading;
    this.message = message || '';
  },

  async init() {
    console.log('init');
    try {
      const data = await storage.load('data');
      const driver = await storage.driver();

      if (!data) return;

      records.records = data.records || [];
      records.current = data.current;
      records.max = driver === 'asyncStorage' ? 50 : 10;

      history.init(data.current, records.content);
    } catch (error) {
      console.error(error);
    } finally {
      store.initialized = true;
    }
  },

  dispatch: (action: Action) => {
    // const action = JSON.parse(JSON.stringify(a)) as Action;

    switch (action.type) {
      case 'init':
        return store.init();

      case 'send_message':
        store.setMessage(action.payload, true);
        return;

      case 'set_loading':
        store.setMessage(store.message, action.payload);
        return;

      case 'new_record':
        store.setMessage('');
        records.setCurrent(null);
        return;

      case 'add_record': {
        store.setMessage('');
        const record = records.create(action.payload.record, action.payload.message);
        history.init(records.current, records.content);
        return record;
      }

      case 'select_record':
        store.setMessage('');
        return records.setCurrent(action.payload);

      case 'duplicate_record':
        store.setMessage('');
        return records.duplicate(action.payload);

      case 'update_record':
        history.update(records.current, action.payload);
        return records.update(records.current, action.payload);

      case 'remove_record':
        history.remove(action.payload);
        return records.remove(action.payload);

      case 'remove_records': {
        const message = 'Вы уверены, что хотите очистить историю? Это действие нельзя отменить.';

        if (window.confirm(message)) {
          history.clear();
          return records.clear();
        }

        throw new Error('not confirmed');
      }

      case 'undo': {
        const present = history.undo(records.current);
        if (!present) return;
        return records.update(records.current, present);
      }

      case 'redo': {
        const present = history.redo(records.current);
        if (!present) return;
        return records.update(records.current, present);
      }

      case 'download': {
        const id = action.payload;
        const content = records.read(id);
        if (!id || !content) return;
        return docx.download(content, id, { sign: toggles.get('docx_sign') });
      }

      case 'reset':
        if (records.current) records.remove(records.current);
        else records.clear();

        history.clear();
        store.setMessage('');
        return;
    }
  },
});

const autosave = debounce(() => {
  // if (import.meta.env.MODE === 'development') {
  //   console.log('snapshot', JSON.parse(JSON.stringify(records)));
  // }

  return storage
    .save('data', {
      records: records.records,
      current: records.current,
    })
    .catch(console.error);
}, 500);

subscribe(records, autosave);

export default store;
