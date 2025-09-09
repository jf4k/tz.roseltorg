import { AsteriskIcon } from 'lucide-react';
import { Tooltip, type TooltipProps } from 'antd';

type Props = TooltipProps & {
  gap?: string;
  size?: number;
  tooltip?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

const Wrapper: React.FC<React.HTMLAttributes<HTMLSpanElement>> = (props) => (
  <div {...props}>{props.children}</div>
);

const Asterisk = ({ children, size = 19, className = '', tooltip, ...props }: Props) => {
  const content = (
    <div className={`flex items-center gap-[7px] cursor-default group ${className}`}>
      {children}

      <AsteriskIcon
        size={size}
        className='opacity-50 group-hover:opacity-80 transition-opacity duration-200'
      />
    </div>
  );

  return tooltip ? (
    <Tooltip
      color='#fff'
      placement='bottomLeft'
      classNames={{ root: 'max-w-[300px] w-full', body: '!p-3.5' }}
      title={tooltip}
      {...props}
    >
      <Wrapper>{content}</Wrapper>
    </Tooltip>
  ) : (
    content
  );
};

export default Asterisk;
