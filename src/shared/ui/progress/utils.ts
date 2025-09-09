type Params = {
  steps?: string;
  interval?: number;
  round?: number;
  duration?: number;
  onChange?: (value: number) => void;
};

const defaults: Required<Omit<Params, 'duration'>> & { duration?: number } = {
  steps: '0-0.5;60-0.1;',
  interval: 100,
  round: 1000,
  duration: undefined,
  onChange: () => {},
};

const parseSteps = (steps: string) => {
  return steps
    .split(';')
    .filter(Boolean)
    .map((step) => {
      const [progress, speed] = step.split('-').map(Number);
      return [progress, speed] as [number, number];
    });
};

const progress = (params: Params = {}) => {
  if (params.interval && params.interval < 16) {
    console.warn('Interval should not be less than 16ms (60fps)');
    params.interval = 16;
  }

  let finalParams = { ...defaults, ...params };
  let isRunning = false;

  const setParams = (p: Params) => {
    finalParams = { ...defaults, ...p };
  };

  const { steps, onChange, round, duration } = finalParams;

  const allSteps = parseSteps(steps);
  const baseValue = allSteps[0]?.[0] ?? 0;
  const baseStep = allSteps[0]?.[1] ?? 0.5;

  let rawValue = baseValue;
  let step = baseStep;
  let startTime: number | null = null;
  let rafId: number | null = null;

  const getStep = (progress: number) => {
    for (let i = allSteps.length - 1; i >= 0; i--) {
      if (progress >= allSteps[i][0]) {
        return allSteps[i][1];
      }
    }
    return baseStep;
  };

  const stop = () => {
    isRunning = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
      startTime = null;
      lastTime = null;
    }
  };

  const reset = () => {
    stop();
    rawValue = baseValue;
    step = baseStep;
    onChange?.(0);
  };

  let lastTime: number | null = null;

  const animate = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    if (!lastTime) lastTime = timestamp;
    const delta = timestamp - lastTime;
    lastTime = timestamp;

    rawValue += step * (delta / finalParams.interval!);

    const ratio = Math.atan(rawValue) / (Math.PI / 2);
    const value = Math.round(ratio * 100 * round) / round;

    onChange?.(value);

    const elapsed = timestamp - startTime;
    const complete = value >= 100;

    if ((duration && elapsed >= duration) || complete) {
      onChange?.(100);
      stop();
      return;
    }

    step = getStep(rawValue);
    rafId = requestAnimationFrame(animate);
  };

  const start = () => {
    if (isRunning) return;
    isRunning = true;
    rafId = requestAnimationFrame(animate);
  };

  return { start, stop, reset, setParams };
};

export { progress };
