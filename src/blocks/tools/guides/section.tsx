import { Typography, List, Alert, Table, Space } from 'antd';
import type { SectionData, SectionItem } from './constants';

const { Title, Paragraph, Text } = Typography;

const avatarStyle = {
  width: 24,
  height: 24,
  borderRadius: '50%',
  backgroundColor: 'var(--color-selection-bg)',
  // color: 'var(--color-selection)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 12,
  fontWeight: 500,
};

interface SectionProps {
  data: SectionData;
}

export function Section({ data }: SectionProps) {
  return (
    <Space direction='vertical' size='middle' style={{ width: '100%' }}>
      <Paragraph className='!mb-0'>{data.description}</Paragraph>

      {/* List */}
      {data.list && (
        <div className='flex flex-col gap-2'>
          {data.list.title && <Title level={5}>{data.list.title}</Title>}
          <List
            dataSource={data.list.items as any}
            renderItem={(item, index) => {
              const isStringItem = typeof item === 'string';
              const itemData = isStringItem
                ? { title: item, description: '' }
                : (item as SectionItem);

              return (
                <List.Item>
                  {data.list?.numbered ? (
                    <List.Item.Meta
                      avatar={<div style={avatarStyle}>{index + 1}</div>}
                      title={itemData.title}
                      description={itemData.description}
                      className='leading-tight'
                    />
                  ) : (
                    <Text className='leading-tight'>{itemData.title}</Text>
                  )}
                </List.Item>
              );
            }}
          />
        </div>
      )}

      {/* Table */}
      {data.table && (
        <div className='flex flex-col gap-2'>
          {data.table.title && <Title level={5}>{data.table.title}</Title>}
          <Table
            columns={data.table.columns}
            dataSource={data.table.data}
            pagination={false}
            size='small'
            bordered
          />
        </div>
      )}

      {/* Info Alert */}
      {data.info && <Alert description={data.info.text} type='info' />}
    </Space>
  );
}

export default Section;
