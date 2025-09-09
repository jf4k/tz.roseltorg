import cl from './Badge.module.scss';

interface BadgeProps {
  value: React.ReactNode;
  backgroundColor?: string;
}

export default function Badge({ value, backgroundColor }: BadgeProps) {
  return (
    <span className={cl.badge} style={{ backgroundColor }}>
      {value}
    </span>
  );
}
