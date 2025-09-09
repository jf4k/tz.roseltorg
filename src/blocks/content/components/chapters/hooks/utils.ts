import { cursorAtEnd } from '@utils';

export const focusChapter = (chapterId: string, onDesc = false) => {
  const [title, desc] =
    document.querySelectorAll<HTMLElement>(
      `[data-chapter-id="${chapterId}"] [contenteditable="true"]`
    ) || [];

  if (onDesc && desc) {
    desc.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (!title) return;

  title.focus();
  cursorAtEnd(title);
};

export const scrollToChapter = (chapterId: string) => {
  const el = document.querySelector(`[data-chapter-id="${chapterId}"]`);
  if (!el) return;
  if (el.scrollIntoView) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const top = el.getBoundingClientRect().top + window.pageYOffset - 60;
  window.scrollTo({ top, behavior: 'smooth' });
};
