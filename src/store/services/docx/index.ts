import { type IContent } from '@api';
import { download } from '@utils';
import { getContent, getFilename } from './utils';
import { type FTDocx } from './docx';

export default {
  download: async (content: IContent, fileId: string, ft: FTDocx) => {
    const data = getContent(content);

    const blob = await import('./docx').then((m) => m.default.build(data, ft));
    const filename = getFilename(fileId, data);

    return download(blob, filename);
  },
};
