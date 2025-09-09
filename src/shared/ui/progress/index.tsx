import { useRef, useEffect, useState } from 'react';
import { Typography, Flex, theme, Divider } from 'antd';
import { ProgressItems, type ProgressItem } from './items';
import type { ProgressVariant } from './types';

type Props = {
  label?: string;
  visible?: boolean;
  steps?: ProgressItem[];
  tips?: ProgressItem[];
  hideDelay?: number;
  hideProgress?: boolean;
  variant?: ProgressVariant;
  completed?: boolean;
};

export const Progress = ({
  visible = true,
  label = 'Прогресс',
  steps,
  tips,
  hideDelay = 300,
  hideProgress = false,
  variant = 'steps',
  completed = false,
}: Props) => {
  const start = useRef<number>(Date.now());
  const [tokens] = useState(theme.useToken().token);
  const [progress, setProgress] = useState(0);
  const [internalVisible, setInternalVisible] = useState(visible);
  const [hiding, setHiding] = useState(false);

  const fixed = progress >= 98 ? 2 : progress >= 90 ? 1 : 0;

  useEffect(() => {
    let rafId: number;

    const animate = () => {
      if (completed) {
        setProgress(100);
        cancelAnimationFrame(rafId);
        return;
      }

      if (visible) {
        const elapsed = (Date.now() - start.current) / 1000;
        const value = (Math.atan(elapsed / 3) / (Math.PI / 2)) * 100;

        setInternalVisible(true);
        setHiding(false);

        setProgress(value);

        rafId = requestAnimationFrame(animate);
        return;
      }

      setProgress(100);
      setHiding(true);

      setTimeout(() => {
        setInternalVisible(false);
      }, hideDelay);
    };

    if (visible) {
      start.current = Date.now();
      setInternalVisible(true);
      rafId = requestAnimationFrame(animate);
    } else {
      animate();
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible, completed, hideDelay]);

  if (!internalVisible) return null;

  return (
    <Flex
      vertical={!!label}
      align={label ? 'inherit' : 'center'}
      style={{
        width: '100%',
        opacity: hiding ? 0 : 1,
        transition: 'opacity 0.3s ease-in-out',
      }}
      gap={label ? 8 : 0}
    >
      {!hideProgress && (
        <>
          <Flex justify='space-between'>
            {label && (
              <Typography.Title level={5} style={{ margin: 0 }}>
                {label}
              </Typography.Title>
            )}
            <Typography.Text type='secondary' style={{ fontFamily: 'monospace' }}>
              {progress.toFixed(fixed)}%
            </Typography.Text>
          </Flex>

          <Flex
            style={{
              height: 7,
              background: tokens.Progress?.remainingColor ?? '#eee',
              overflow: 'hidden',
              borderRadius: 999,
              width: '100%',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                background: tokens.Progress?.defaultColor ?? tokens['geekblue-6'],
                transformOrigin: 'left',
                transform: `scaleX(${progress / 100})`,
                willChange: 'transform',
                transition: 'transform 100ms ease-in-out',
              }}
            />
          </Flex>
        </>
      )}

      {steps && steps.length > 0 && (
        <ProgressItems mode={variant} items={steps} progress={progress} />
      )}

      {tips && tips.length > 0 && (
        <>
          <Divider style={{ margin: '0.75rem 0' }} />
          <ProgressItems mode='tips' items={tips} progress={progress} />
        </>
      )}
    </Flex>
  );
};

export type { ProgressItem };
export default Progress;
