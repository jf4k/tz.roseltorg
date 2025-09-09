import { proxy, subscribe, useSnapshot } from 'valtio';
import { TOGGLES, type Toggle } from './constants';

const toggles = proxy({
  open: false,
  items: TOGGLES as Record<string, Toggle>,

  setOpen: (value: boolean) => {
    toggles.open = value;
  },

  setItem: (key: string, value: boolean) => {
    if (toggles.items[key]) {
      toggles.items[key].enabled = value;
    }
  },

  toggle: (key: string) => {
    if (toggles.items[key]) {
      toggles.items[key].enabled = !toggles.items[key].enabled;
    }
  },

  get: (key: keyof typeof TOGGLES) => {
    return toggles.items[key]?.enabled ?? false;
  },
});

const saveValues = () => {
  try {
    const valuesToSave: Record<string, boolean> = {};
    Object.keys(toggles.items).forEach((key) => {
      valuesToSave[key] = toggles.items[key].enabled;
    });
    localStorage.setItem('toggles-storage', JSON.stringify(valuesToSave));
  } catch (error) {
    console.warn('Failed to save toggles to localStorage:', error);
  }
};

const loadSavedValues = () => {
  try {
    const saved = localStorage.getItem('toggles-storage');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Применяем только сохраненные значения enabled
      Object.keys(parsed).forEach((key) => {
        if (toggles.items[key] && typeof parsed[key] === 'boolean') {
          toggles.items[key].enabled = parsed[key];
        }
      });
    } else {
      saveValues();
    }
  } catch (error) {
    console.warn('Failed to load toggles from localStorage:', error);
  }
};

loadSavedValues();

subscribe(toggles.items, () => {
  saveValues();
});

export const useToggle = (key: keyof typeof TOGGLES) => {
  return useSnapshot(toggles).items[key].enabled;
};

export { toggles };
