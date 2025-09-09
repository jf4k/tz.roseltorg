import localforage from 'localforage';

export class Storage<T extends Record<string, any>> {
  private store: LocalForage = localforage.createInstance({
    name: 'app_name',
    storeName: 'app_data',
  });

  loading: Record<keyof T | 'global', boolean> = {} as any;
  error: Record<keyof T | 'global', string | null> = {} as any;
  serialize: boolean;

  constructor(config: Partial<LocalForageOptions> = {}, serialize = true) {
    this.store.config({
      ...config,
    });
    this.serialize = serialize;
  }

  private setLoading<K extends keyof T | 'global'>(key: K, value: boolean) {
    this.loading[key] = value;
  }

  private setError<K extends keyof T | 'global'>(key: K, value: string | null) {
    this.error[key] = value;
  }

  async save<K extends keyof T>(key: K, data: T[K]): Promise<void> {
    try {
      this.setLoading(key, true);
      this.setError(key, null);
      await this.store.setItem(key as string, this.serialize ? JSON.stringify(data) : data);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Ошибка сохранения';
      this.setError(key, msg);
      throw error;
    } finally {
      this.setLoading(key, false);
    }
  }

  async load<K extends keyof T>(key: K): Promise<T[K] | null> {
    try {
      this.setLoading(key, true);
      this.setError(key, null);
      const data = await this.store.getItem<T[K]>(key as string);
      return this.serialize ? (data ? JSON.parse(data as string) : null) : data;
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Ошибка загрузки';
      this.setError(key, msg);
      throw error;
    } finally {
      this.setLoading(key, false);
    }
  }

  async remove<K extends keyof T>(key: K): Promise<void> {
    try {
      this.setLoading(key, true);
      this.setError(key, null);
      await this.store.removeItem(key as string);
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Ошибка удаления';
      this.setError(key, msg);
      throw error;
    } finally {
      this.setLoading(key, false);
    }
  }

  async clear(): Promise<void> {
    try {
      this.setLoading('global', true);
      this.setError('global', null);
      await this.store.clear();
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Ошибка очистки';
      this.setError('global', msg);
      throw error;
    } finally {
      this.setLoading('global', false);
    }
  }

  async has<K extends keyof T>(key: K): Promise<boolean> {
    try {
      const value = await this.store.getItem(key as string);
      return value !== null;
    } catch {
      return false;
    }
  }

  async driver(): Promise<string> {
    return await this.store.driver();
  }
}

export default Storage;
