import type { ICharacteristic } from '@api';
import type { ReducerAction } from '../types';

export function characteristicReducer(
  characteristics: ICharacteristic[],
  action: ReducerAction
): ICharacteristic[] {
  switch (action.type) {
    case 'add_characteristic': {
      return [...characteristics, action.payload.characteristic];
    }

    // case 'remove_characteristic': {
    //   return characteristics.filter((char) => char.item_id !== action.payload.id);
    // }

    case 'update_characteristic': {
      return characteristics.map((char) =>
        char.item_id === action.payload.id ? action.payload.characteristic : char
      );
    }

    // case 'reorder_characteristics': {
    //   const characteristicMap = new Map(characteristics.map((char) => [char.item_id, char]));
    //   return action.payload.ids
    //     .map((id) => characteristicMap.get(id))
    //     .filter(Boolean) as ICharacteristic[];
    // }

    // Убираем сложные экшены - теперь просто обновляем через update_characteristic
    // case 'add_to_main_chars': ...
    // case 'remove_from_main_chars': ...

    case 'update_service': {
      return characteristics.map((char) => {
        if (char.item_id === action.payload.tableId && char.services) {
          const updatedServices = {
            ...char.services,
            main_services: char.services.main_services.map((service) =>
              service.id === action.payload.id
                ? { ...service, [action.payload.key]: action.payload.value }
                : service
            ),
          };
          return { ...char, services: updatedServices };
        }
        return char;
      });
    }

    case 'replace_service': {
      return characteristics.map((char) => {
        if (char.item_id === action.payload.tableId && char.services) {
          const { main_services, additional_services } = char.services;

          const oldService = main_services.find((s) => s.id === action.payload.id);
          if (!oldService) return char;

          const updatedMain = main_services.map((s) =>
            s.id === action.payload.id ? action.payload.newService : s
          );

          const updatedAdditional = [
            ...additional_services.filter((s) => s.id !== action.payload.newService.id),
            ...(additional_services.some((s) => s.id === oldService.id) ? [] : [oldService]),
          ];

          const updatedServices = {
            ...char.services,
            main_services: updatedMain,
            additional_services: updatedAdditional,
          };
          return { ...char, services: updatedServices };
        }
        return char;
      });
    }

    case 'reorder_services': {
      return characteristics.map((char) => {
        if (char.item_id === action.payload.tableId && char.services) {
          const updatedServices = {
            ...char.services,
            main_services: action.payload.services,
          };
          return { ...char, services: updatedServices };
        }
        return char;
      });
    }

    case 'remove_service': {
      return characteristics.map((char) => {
        if (char.item_id === action.payload.tableId && char.services) {
          const { main_services, additional_services } = char.services;
          const removed = main_services.find((s) => s.id === action.payload.id);
          if (!removed) return char;

          const updatedServices = {
            ...char.services,
            main_services: main_services.filter((s) => s.id !== action.payload.id),
            additional_services: [
              ...additional_services.filter((s) => s.id !== removed.id),
              removed,
            ],
          };
          return { ...char, services: updatedServices };
        }
        return char;
      });
    }

    default:
      return characteristics;
  }
}
