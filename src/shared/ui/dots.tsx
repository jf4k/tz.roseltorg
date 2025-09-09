interface Props {
  size?: number;
  gap?: number;
  color?: string;
  count?: number;
}

const Dots = ({ size = 6, gap = 4, color = 'var(--color-primary)', count = 3 }: Props) => {
  return (
    <div className='flex' style={{ gap }}>
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className='rounded-full inline-block animate-bounce'
          style={{
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: color,
            animationDelay: `${index * 0.12}s`,
          }}
        />
      ))}
    </div>
  );
};

export default Dots;
