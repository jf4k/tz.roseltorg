import { useState, useEffect, useRef } from 'react';
import { showErrorNotification } from '@ui/error-notification';
import { useStore } from '@store';
import api from '@api';

export const useLoading = () => {
  const { message, dispatch } = useStore();

  const [percent, setPercent] = useState(0);
  const [error, setError] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lockRef = useRef(false);
  const mountedRef = useRef(false);

  const stopPolling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    lockRef.current = false;
  };

  const handleJobResult = async (job: string, stage?: string) => {
    try {
      const record = await api.result({ id: job });

      if (record?.status === 'ready') {
        dispatch({ type: 'add_record', payload: { record, message } });
      } else {
        throw new Error(stage || 'unknown');
      }
    } catch (err) {
      console.error(err);
      showErrorNotification('Возникла непредвиденная ошибка во время загрузки ТЗ');
      setError(true);
      stopPolling();
      dispatch({ type: 'set_loading', payload: false });
    }
  };

  const startPolling = (job: string) => {
    intervalRef.current = setInterval(async () => {
      if (!mountedRef.current || error) {
        stopPolling();
        return;
      }

      if (lockRef.current) return;
      lockRef.current = true;

      try {
        const data = await api.progress({ id: job });

        setPercent(data.percent);

        if (data.done || data.stage === 'error') {
          stopPolling();
          handleJobResult(job, data.stage);
        }
      } catch (err) {
        console.error(err);
        showErrorNotification('Ошибка опроса статуса загрузки');
        setError(true);
      } finally {
        lockRef.current = false;
      }
    }, 2000);
  };

  const startJob = async () => {
    try {
      const { job_id } = await api.start(message);
      startPolling(job_id);
    } catch (err) {
      console.error(err);
      showErrorNotification('Возникла непредвиденная ошибка во время загрузки ТЗ.');
      setError(true);
    }
  };

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopPolling();
    };
  }, []);

  useEffect(() => {
    if (!message) {
      stopPolling();
      return;
    }

    setPercent(0);
    setError(false);
    stopPolling();
    startJob();

    return () => {
      stopPolling();
    };
  }, [message]);

  return { done: percent >= 100, error, retry: startJob };
};
