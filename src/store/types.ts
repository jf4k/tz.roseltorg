import type { IDocument, IContent } from '@api';

export type Action =
  | { type: 'init' }
  | { type: 'send_message'; payload: string }
  | { type: 'set_loading'; payload: boolean }
  | { type: 'new_record' }
  | { type: 'add_record'; payload: { record: IDocument; message: string } }
  | { type: 'add_record'; payload: { record: IDocument; message: string } }
  | { type: 'select_record'; payload: string }
  | { type: 'duplicate_record'; payload: string }
  | { type: 'update_record'; payload: IContent }
  | { type: 'remove_record'; payload: string }
  | { type: 'remove_records' }
  | { type: 'download'; payload: string }
  | { type: 'undo' }
  | { type: 'redo' }
  | { type: 'reset' };
