import { Badge, message, Divider, Flex, Typography, Button } from 'antd';
import { Search, Clipboard } from 'lucide-react';

function OKPD2Info({ code }: { code?: string }) {
  if (!code) return null;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`ОКПД2: ${code}`);
    message.success('Код ОКПД2 скопирован');
  };

  const parts = code.split('.');
  const highAccuracy = parts.slice(0, 2).join('.');
  const lowAccuracy = parts.slice(2).join('.');

  return (
    <Flex vertical>
      <Flex gap={6} vertical>
        <Typography.Text strong>Точность определения ОКПД2</Typography.Text>
        <Flex vertical gap={5}>
          <Badge
            status='default'
            text={
              <span>
                <code className='font-medium'>{highAccuracy}</code>: высокая точность
              </span>
            }
          />
          <Badge
            status='default'
            text={
              <span>
                <code className='font-medium'>{lowAccuracy}</code>: требуется проверка
              </span>
            }
          />
        </Flex>
      </Flex>

      <Divider size='small' />

      <Button type='text' block size='small' icon={<Search size={13} />} onClick={copyToClipboard}>
        <code className='text-sm font-medium'>ОКПД2 {code}</code>
        <Clipboard size={13} className='ml-auto' />
      </Button>
    </Flex>
  );
}

export default OKPD2Info;
