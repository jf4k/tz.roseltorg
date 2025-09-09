export * from '../models/diff';
export * from './text';
export * from './limit-by-tmsp';
export * from './debounce';

export function shortId() {
  return '_' + Math.random().toString(36).substr(2, 9);
}

export const download = (blob?: Blob | null, filename?: string) => {
  if (!blob) return;

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename || '';
  link.click();
  window.URL.revokeObjectURL(url);
};

export async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }

  // fallback для http или старых браузеров
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  } finally {
    document.body.removeChild(textarea);
  }

  return success;
}

export const focusNextElement = (
  target: HTMLElement,
  selector: string = '[contenteditable="true"]'
) => {
  const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));

  const currentIndex = elements.indexOf(target);
  if (currentIndex >= 0) {
    const nextEl = elements[currentIndex + 1];
    nextEl?.focus();
  }
};

// Выделение курсора в конец текста
export const cursorAtEnd = (el: HTMLElement) => {
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);

  const sel = window.getSelection();
  sel?.removeAllRanges();
  sel?.addRange(range);
};
