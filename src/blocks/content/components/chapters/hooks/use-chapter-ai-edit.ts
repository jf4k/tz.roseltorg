import { useState, useCallback } from 'react';
import { App } from 'antd';
import api, { type EditReq } from '@api';
import type { ChaptersProps, AiPending } from '../types';
import { scrollToChapter } from './utils';

export const useChapterAiEdit = (
  mainItems: ChaptersProps['mainItems'],
  onChange: ChaptersProps['onChange']
) => {
  const { message } = App.useApp();

  const [pending, setPending] = useState<AiPending>({ id: '' });
  const [disabled, setDisabled] = useState(false);
  const [promt, setPromt] = useState('');

  const editAi = useCallback(
    async (chapterId: string, chapterData: EditReq) => {
      const oldChapter = mainItems.find((ch) => ch.id === chapterId);

      const name = pending?.baseName || oldChapter?.name || '';
      const description = pending?.baseDesc || oldChapter?.text || '';

      if (chapterData.promt) {
        setPromt(chapterData.promt);
      }

      setDisabled(true);
      try {
        const editReq = {
          name: chapterData.name || name,
          description: chapterData.description || description,
          promt: chapterData.promt || promt,
        };

        const response = await api.edit(editReq);

        if (!response?.action) {
          setPromt('');
          return;
        }

        if (response.action.action_type === 'explanation') {
          setPending({ ...pending, explanation: response.action.content });
          setPromt('');
          return;
        }

        if (response.action.action_type === 'modification') {
          if (!oldChapter) return;

          const responseName = response.name ?? '';
          const responseDesc = response.action.content ?? '';
          const explanation = response.action.description ?? '';

          setPending({
            id: chapterId,
            baseName: name || '',
            baseDesc: description || '',
            newName: responseName,
            newDesc: responseDesc,
            explanation,
            modification: true,
          });
        }
      } catch (error) {
        message.error('Не удалось выполнить запрос');
        console.error(error);
      } finally {
        setDisabled(false);
      }
    },
    [message, mainItems, promt, pending, setPromt]
  );

  const confirmAi = useCallback(() => {
    if (!pending) return;
    const chapterId = pending.id;

    setDisabled(true);
    try {
      const name = pending.pendingName || pending.newName || pending.baseName || '';
      const desc = pending.pendingDesc || pending.newDesc || pending.baseDesc || '';

      if (!name.length && !desc.length) {
        console.error('ai edit: empty payload');
        return;
      }

      onChange(chapterId, 'name', name);
      onChange(chapterId, 'text', desc);

      setPromt('');
      setPending({ id: '' });

      scrollToChapter(chapterId);
    } catch (error) {
      message.error('Не удалось отредактировать главу');
      console.error(error);
    } finally {
      setDisabled(false);
    }
  }, [message, pending, onChange, setPromt]);

  const cancelAi = useCallback(
    (close: boolean) => {
      if (close) {
        setPromt('');
        setPending({ id: '' });
        return;
      }

      setPending({
        id: pending.id || '',
        baseName: pending.baseName,
        baseDesc: pending.baseDesc,
      });
    },
    [pending, setPromt]
  );

  const toggleAi = useCallback(
    (chapterId: string) => {
      if (pending.id === chapterId) {
        confirmAi();
        setPending({ id: '' });

        return;
      }

      return setPending({ id: chapterId });
    },
    [pending.id, setPending, confirmAi]
  );

  //todo - обрабатывать onChange
  const setPendingDesc = useCallback(
    (desc: string) => setPending({ ...pending, pendingDesc: desc }),
    [pending]
  );

  return {
    pending,
    disabled,
    editAi,
    confirmAi,
    cancelAi,
    setPendingDesc,
    toggleAi,
  };
};
