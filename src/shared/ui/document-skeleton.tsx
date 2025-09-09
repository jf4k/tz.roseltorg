import { Skeleton } from 'antd';
import cn from 'classnames';

const DocumentSkeleton = ({ className }: { className?: string }) => (
  <div className={cn('w-full rounded-lg shadow-document p-10 flex flex-col gap-3', className)}>
    <Skeleton active title={{ width: '40%' }} paragraph={false} style={{ marginBottom: 8 }} />

    <Skeleton
      active
      paragraph={{ rows: 5, width: ['100%', '100%', '100%', '100%', '100%'] }}
      title={false}
      style={{ marginBottom: 0 }}
    />

    <Skeleton active title={{ width: '55%' }} paragraph={{ rows: 2, width: ['90%', '80%'] }} />

    <Skeleton
      active
      title={{ width: '35%' }}
      paragraph={{ rows: 3, width: ['80%', '70%', '85%'] }}
    />

    <Skeleton
      active
      title={{ width: '45%' }}
      paragraph={{ rows: 4, width: ['95%', '80%', '70%', '60%'] }}
    />
  </div>
);

export default DocumentSkeleton;
