import type { ISpecification } from '@api';
import type { ReducerAction } from '../types';

export function specificationReducer(state: ISpecification, action: ReducerAction): ISpecification {
  switch (action.type) {
    case 'update_specification_items':
      return {
        ...state,
        items: action.payload,
      };
    default:
      return state;
  }
}
