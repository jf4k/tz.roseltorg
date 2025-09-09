import type { ReducerAction } from './types';
import { characteristicReducer } from './reducers/characteristic-reducer';
import { chaptersReducer } from './reducers/chapters-reducer';
import { specificationReducer } from './reducers/specification-reducer';
import type { IContent } from '@api';

type Params = {
  state: IContent | null | undefined;
  action: ReducerAction;
};

export function reducer({ state, action }: Params): IContent {
  if (!state) {
    throw new Error('Cannot reduce null state without init action');
  }

  const { main_chapters, additional_chapters } = chaptersReducer(state, action);

  return {
    ...state,
    main_chapters,
    additional_chapters,
    characteristics: characteristicReducer(state.characteristics, action),
    specification: specificationReducer(state.specification, action),
  };
}
