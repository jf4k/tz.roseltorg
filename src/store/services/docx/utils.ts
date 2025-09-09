import type { IContent } from '@api';

export const getFilename = (fileId: string, content: IContent | null, join = '_') => {
  const specItems = content?.specification.items;
  const specLabels = specItems
    ?.map((item) => {
      const name = item.item_name;
      const quantity = item.quantity;
      return quantity && parseInt(quantity) > 1 ? `${name}${join}${quantity}` : name;
    })
    .filter(Boolean)
    .join(join);

  const now = new Date();
  const date = now.toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return `ТЗ${join}${specLabels || fileId}${join}${date}.docx`;
};

export const getContent = (payload: IContent): IContent => {
  return {
    ...payload,
    characteristics: payload.characteristics.map((ch) => ({
      ...ch,
      services: ch.services
        ? {
            main_services: ch.services?.main_services || [],
            additional_services: [],
          }
        : null,
    })),
  };
};
