export type Sub = { text: string; duration: number };

export type Step = {
  id: string | number;
  name: string;
  description: string;
  duration: number; // ms total
  subSteps: Sub[]; // duration: 0..1 fractions sum ~ 1
};

export type Status = 'wait' | 'process' | 'finish';
