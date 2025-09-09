import type { ICharacteristic, IService } from '@api';
import { shortId } from '@utils';

export const prepareCharacteristics = (characteristics?: ICharacteristic[]) => {
  if (!characteristics) return [];

  return characteristics.map((char) => {
    const tableChars: typeof char.main_chars = [];
    const textServices: IService[] = [];

    for (const ch of char.main_chars || []) {
      if (ch.presentation === 'text') {
        textServices.push({
          id: shortId(),
          name: ch.name,
          text: ch.text || '',
        });
      } else {
        tableChars.push(ch);
      }
    }

    const mainServices = [...(char.services?.main_services || []), ...textServices];

    return {
      ...char,
      item_id: char.item_id || shortId(),
      main_chars: tableChars,
      services: mainServices.length
        ? {
            main_services: mainServices,
            additional_services: char.services?.additional_services || [],
          }
        : null,
    };
  });
};
