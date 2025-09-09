import type { ICharacteristic, IContent, ISpecificationItem } from '@api';

const labels = {
  product: {
    quantity: 'Количество',
    characteristics: {
      item_name: 'Наименование товара',
      OKPD2: 'ОКПД2',
      quantity: 'Количество',
      address: 'Место поставки товара',
      delivery_date: 'Срок поставки товара',
      main_chars: 'Характеристики товара',
    },
  },
  service: {
    quantity: 'Объем',
    characteristics: {
      item_name: 'Наименование услуги',
      OKPD2: 'ОКПД2',
      quantity: 'Объем',
      address: 'Место оказания услуги',
      delivery_date: 'Срок оказания услуги',
      main_chars: 'Характеристики услуги',
    },
  },
};

// todo - перенести на уровень
export class Content {
  static specification = (
    content: IContent
  ): {
    colunms: string[];
    sizes: number[];
    items: { id: keyof ISpecificationItem | 'index'; value: string }[][];
  } => {
    const product = content.product_type === 'product';
    const quantity = product ? labels.product.quantity : labels.service.quantity;
    const colunms = ['№', 'Наименование', quantity, 'Цена', 'Срок', 'Адрес'];
    const sizes = [6, 20, 18, 18, 18, 20];

    const items = content.specification.items.map((item, index) => [
      { id: 'index' as const, value: String(index + 1) },
      { id: 'item_name' as const, value: item.item_name || '—' },
      { id: 'quantity' as const, value: item.quantity ? String(item.quantity) : '—' },
      { id: 'price' as const, value: item.price ? String(item.price) : '—' },
      { id: 'delivery_deadline' as const, value: item.delivery_deadline || '—' },
      { id: 'address' as const, value: item.address || '—' },
    ]);

    return { colunms, sizes, items };
  };

  static characteristic = (
    ch: ICharacteristic
  ): { id: keyof ICharacteristic; label: string; value?: string }[] => {
    const service =
      ch.item_type === 'services' ||
      ch.services !== null ||
      ch.chapter_name?.toLowerCase().includes('услуг');

    const l = service ? labels.service.characteristics : labels.product.characteristics;

    return [
      { id: 'item_name', label: l.item_name, value: ch.item_name || '—' },
      { id: 'OKPD2', label: l.OKPD2, value: ch.OKPD2 || '—' },
      { id: 'quantity', label: l.quantity, value: ch.quantity ? String(ch.quantity) : '—' },
      { id: 'address', label: l.address, value: ch.address || '—' },
      { id: 'delivery_date', label: l.delivery_date, value: ch.delivery_date || '—' },
      { id: 'main_chars', label: l.main_chars },
    ];
  };
}

export default Content;
