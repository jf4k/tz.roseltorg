import type { IChapter } from '@api';
import type { ReducerAction } from '../types';

type ChaptersState = {
  main_chapters: IChapter[];
  additional_chapters: IChapter[];
};

export function chaptersReducer(state: ChaptersState, action: ReducerAction): ChaptersState {
  switch (action.type) {
    case 'update_chapter': {
      return {
        ...state,
        main_chapters: state.main_chapters.map((ch) =>
          ch.id === action.payload.id ? { ...ch, [action.payload.key]: action.payload.value } : ch
        ),
      };
    }

    case 'remove_chapter': {
      const removed = state.main_chapters.find((ch) => ch.id === action.payload.id);
      if (!removed) return state;

      return {
        ...state,
        main_chapters: state.main_chapters.filter((ch) => ch.id !== action.payload.id),
        additional_chapters: [
          ...state.additional_chapters.filter((ch) => ch.id !== removed.id),
          removed,
        ],
      };
    }

    case 'replace_chapter': {
      const oldChapter = state.main_chapters.find((ch) => ch.id === action.payload.id);
      if (!oldChapter) return state;

      const updatedMain = state.main_chapters.map((ch) =>
        ch.id === action.payload.id ? action.payload.newChapter : ch
      );

      const updatedAdditional = [
        ...state.additional_chapters.filter((ch) => ch.id !== action.payload.newChapter.id),
        ...(state.additional_chapters.some((ch) => ch.id === oldChapter.id) ? [] : [oldChapter]),
      ];

      return {
        ...state,
        main_chapters: updatedMain,
        additional_chapters: updatedAdditional,
      };
    }

    case 'reorder_chapters':
      return { ...state, main_chapters: action.payload.chapters };

    default:
      return state;
  }
}
