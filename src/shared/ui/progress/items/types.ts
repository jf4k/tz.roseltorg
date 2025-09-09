export type ProgressItem = {
  id: string;
  at: number | [number, number];
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  hidden?: boolean;
  state?: 'pending' | 'active' | 'completed';
};
