import type { IChapter, IService, ISpecificationItem, ICharacteristic, IChar } from '@api';

export type ReducerAction =
  | {
      type: 'select_chapter';
      payload: {
        id: string;
        name: string;
        text: string;
      };
    }
  | {
      type: 'update_chapter';
      payload: {
        id: string;
        key: keyof IChapter;
        value: string | number;
      };
    }
  | {
      type: 'reorder_chapters';
      payload: {
        chapters: IChapter[];
      };
    }
  | {
      type: 'update_specification_items';
      payload: ISpecificationItem[];
    }
  | {
      type: 'remove_chapter';
      payload: {
        id: string;
      };
    }
  | {
      type: 'replace_chapter';
      payload: {
        id: string;
        newChapter: IChapter;
      };
    }
  | {
      type: 'update_characteristic';
      payload: {
        id: string;
        characteristic: ICharacteristic;
      };
    }
  | {
      type: 'add_characteristic';
      payload: {
        characteristic: ICharacteristic;
      };
    }
  // | {
  //     type: 'remove_characteristic';
  //     payload: {
  //       id: string;
  //     };
  //   }
  // | {
  //     type: 'reorder_characteristics';
  //     payload: {
  //       ids: string[];
  //     };
  //   }
  | {
      type: 'update_main_chars';
      payload: {
        id: string;
        main_chars: IChar[];
      };
    }
  | {
      type: 'update_dop_chars';
      payload: {
        id: string;
        dop_chars: IChar[];
      };
    }
  | {
      type: 'update_service';
      payload: {
        id: string;
        key: keyof IService;
        value: string | number;
        tableId: string;
      };
    }
  // | {
  //     type: 'select_service';
  //     payload: {
  //       id: string;
  //       name: string;
  //       text: string;
  //       tableId: string;
  //     };
  //   }
  | {
      type: 'reorder_services';
      payload: {
        services: IService[];
        tableId: string;
      };
    }
  | {
      type: 'replace_service';
      payload: {
        id: string;
        newService: IService;
        tableId: string;
      };
    }
  | {
      type: 'remove_service';
      payload: {
        id: string;
        tableId: string;
      };
    };
