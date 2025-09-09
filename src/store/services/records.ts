import { proxy } from 'valtio';
import type { IDocument, IContent } from '@api/types';

export default proxy({
  records: [] as IDocument[],
  current: null as string | null,
  max: 100,

  get content(): IContent | undefined {
    return this.read(this.current);
  },

  setCurrent(id: string | null) {
    this.current = id;
  },

  create(record: IDocument, message: string) {
    record.meta = { message, updated_at: Date.now() };

    this.current = record.file_id;

    this.records = [...this.records, record].sort(
      (a, b) => (a.meta?.updated_at || 0) - (b.meta?.updated_at || 0)
    );

    if (this.records.length <= this.max) return;

    this.records.slice(0, this.records.length - this.max).forEach((record) => {
      this.remove(record.file_id);
    });
  },

  read(id?: string | null): IContent | undefined {
    if (!id) return;
    return this.records.find((r) => r.file_id === id)?.content;
  },

  update(id: string | null | undefined, content: IContent) {
    if (!id) return;
    const index = this.records.findIndex((r) => r.file_id === id);
    if (index < 0) return;
    const record = this.records[index];

    this.records[index] = {
      ...record,
      content,
      meta: { message: record.meta?.message || '', updated_at: Date.now() },
    };
  },

  duplicate(id: string) {
    const original = this.records.find((r) => r.file_id === id);
    if (!original) return;

    const duplicated: IDocument = {
      ...original,
      job_id: `${original.job_id}_copy_${Date.now()}`,
      file_id: `${original.file_id}_copy_${Date.now()}`,
    };

    this.create(duplicated, original.meta?.message || 'Без названия');
  },

  remove(id: string) {
    const index = this.records.findIndex((r) => r.file_id === id);
    if (index < 0) return;

    this.records.splice(index, 1);

    // Если удаляем текущий, очищаем текущий
    if (this.current === id) {
      this.current = null;
      // this.current = this.records[index - 1]?.file_id || null;
    }
  },

  clear() {
    this.records = [];
    this.current = null;
  },
});
