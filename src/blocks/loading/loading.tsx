import { useEffect, useMemo, useState } from 'react';
import { Steps } from 'antd';
import { CheckCircle, Circle } from 'lucide-react';
import cn from 'classnames';
import Dots from '@ui/dots';
import DocumentSkeleton from '@ui/document-skeleton';
import Error from '@ui/error';
import { steps } from './constants';
import type { Status } from './types';
import { useLoading } from './use-loading';
import './styles.global.scss';
import cl from './styles.module.scss';

type Props = {
  className?: string;
};

export const Loading = ({ className }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSubIndex, setCurrentSubIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const current = useMemo(() => steps[currentIndex], [currentIndex]);

  const { done, error, retry } = useLoading();

  useEffect(() => {
    if (!done) {
      setIsCompleted(false);
      setCurrentIndex(0);
      setCurrentSubIndex(0);
    } else if (done) {
      setIsCompleted(true);
      setCurrentIndex(steps.length - 1);
      setCurrentSubIndex((steps[steps.length - 1]?.subSteps.length ?? 1) - 1);
    }
  }, [done]);

  useEffect(() => {
    if (!current || isCompleted) return;
    const isLastStage = currentIndex === steps.length - 1;
    const lastSubIdx = (current?.subSteps.length ?? 1) - 1;
    const finishedLastStage = isLastStage && currentSubIndex >= lastSubIdx;
    if (finishedLastStage && !done) return;

    const sub = current.subSteps[currentSubIndex];
    if (!sub) return;
    const subMs = Math.max(200, current.duration * sub.duration);
    const t = setTimeout(() => {
      if (currentSubIndex < current.subSteps.length - 1) {
        setCurrentSubIndex((v) => v + 1);
      } else if (currentIndex < steps.length - 1) {
        setCurrentIndex((v) => v + 1);
        setCurrentSubIndex(0);
      } else {
        if (done) setIsCompleted(true);
      }
    }, subMs);
    return () => clearTimeout(t);
  }, [current, currentIndex, currentSubIndex, isCompleted, done]);

  const items = steps.map((step, idx) => {
    const status: Status = (() => {
      if (idx < currentIndex || done) return 'finish';
      if (idx === currentIndex) return 'process';
      return 'wait';
    })();

    const icon =
      status === 'finish' ? (
        <CheckCircle size={20} color='var(--color-primary)' />
      ) : status === 'process' ? (
        <span
          className={'size-3.5 rounded-full inline-block bg-[var(--color-primary)] animate-pulse1'}
        />
      ) : (
        <Circle size={20} color='var(--color-muted-2)' />
      );

    return {
      title: step.name,
      description: step.description,
      status,
      icon,
      className: cl.step,
    };
  });

  const render = () => {
    if (error) return <Error onRetry={retry} className='mt-20' />;

    const title = done ? 'Документ готов!' : 'Создание документа';
    const subtitle = done
      ? 'Запускаем редактор...'
      : (current?.subSteps[currentSubIndex]?.text ?? 'Подготовка к выдаче результата');

    return (
      <div className='flex flex-col gap-6'>
        <div className='text-4xl font-extrabold tracking-wide shim-text'>{title}</div>

        <div className='flex items-center gap-4 text-2xl font-bold text-[var(--color-primary)]'>
          <Dots size={6} gap={4} color='var(--color-primary)' />
          <h4>{subtitle}</h4>
        </div>

        <Steps
          direction='vertical'
          current={currentIndex}
          items={items}
          className='content-loading-screen'
        />

        <DocumentSkeleton />
      </div>
    );
  };

  return (
    <div className={cn(cl.container, className)}>
      <div className={cl.content}>{render()}</div>
    </div>
  );
};

export default Loading;
