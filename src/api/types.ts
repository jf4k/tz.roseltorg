interface EditAction {
  action_type: string;
  content: string;
  description?: string;
}
export type EditRes = { name: string; action: EditAction };
export type EditReq = { name: string; description: string; promt: string };

export type ProgressReq = { id: string };
export type ProgressRes = { percent: number; stage: string; done: boolean };

export type ResultReq = { id: string };
export type ResultRes = IDocument | null;

export type DownloadReq = { id: string; data: IDocument['content'] };
export type DownloadRes = Blob;

/** * IDocument types */
export type IProductType = 'services' | 'product';

export type IService = {
  id: string;
  name: string;
  text: string;
};

export type IServices = {
  main_services: IService[];
  additional_services: IService[];
};

export type IChar = {
  name: string;
  values?: string[];
  selected_value?: string;
  presentation?: 'table' | 'text';
  text?: string;
};

export type ICharacteristic = {
  item_id: string;
  item_type?: 'services' | 'product';
  chapter_name?: string;
  item_name?: string;
  OKPD2?: string;
  quantity?: number | string;
  address?: string;
  addresses?: string[];
  delivery_date?: string;
  main_chars?: IChar[];
  dop_chars?: IChar[];
  services?: IServices | null;
};

export type IChapter = {
  id: string;
  name: string;
  text: string;
};

export type IFulfillment = {
  item_name: string;
  qty: string;
  address: string;
  delivery_date: string;
};

export type ISpecificationItem = {
  item_name: string;
  quantity: string;
  price: string;
  delivery_deadline?: string;
  address?: string;
  currency?: string;
};

export type ISpecification = {
  items: ISpecificationItem[];
};

export type IContent = {
  product_type: IProductType;
  characteristics: ICharacteristic[];
  main_chapters: IChapter[];
  additional_chapters: IChapter[];
  fulfillments: IFulfillment[];
  specification: ISpecification;
};

export type RecordMeta = {
  message: string;
  updated_at: number;
};

export type IDocument = {
  content: IContent;
  status: string;
  file_id: string;
  job_id: string;
  meta?: RecordMeta;
  // files: UploadFile[];
};
