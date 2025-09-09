import { v4 as uuid } from 'uuid';
import instance from './instance';
import type {
  EditReq,
  EditRes,
  ProgressReq,
  ResultReq,
  DownloadReq,
  DownloadRes,
  ResultRes,
  ProgressRes,
} from './types';
import { URLS } from './urls';
import { prepareCharacteristics } from './utils';

const start = (
  message: string,
  file?: Blob | null,
  signal?: AbortSignal
): Promise<{ job_id: string }> => {
  const formData = new FormData();

  if (file) formData.append('file', file);

  formData.append('session_id', uuid());
  formData.append('message', message || '');

  return instance.post(URLS.start, formData, { signal }).then((res) => res.data);
};

const progress = (req: ProgressReq): Promise<ProgressRes> => {
  return instance.get(URLS.progress.replace(':id', req.id)).then((res) => res.data);
};

const result = async (req: ResultReq): Promise<ResultRes> => {
  const res = await instance.get(URLS.result.replace(':id', req.id));

  res.data.content.characteristics = prepareCharacteristics(res.data?.content?.characteristics);

  return res.data;
};

const edit = (req: EditReq): Promise<EditRes> => {
  return instance.post(URLS.edit, req).then((res) => res.data);
};

const download = async (req: DownloadReq): Promise<DownloadRes> => {
  const res = await instance.post(URLS.download.replace(':id', req.id), req.data, {
    responseType: 'blob',
  });

  return new Blob([res.data], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
};

export default {
  start,
  progress,
  result,
  edit,
  download,
};
