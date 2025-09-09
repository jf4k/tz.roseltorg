import { useEffect } from 'react';

interface UseKeyCommitParams {
  key: string;
  isActive: boolean;
  onCommit: () => void;
}

export function useKeyCommit({ key, isActive, onCommit }: UseKeyCommitParams) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isActive && e.key === key) {
        onCommit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [key, isActive, onCommit]);
}

interface UseKeyFullTextClearParams {
  keys: string[];
  isActive: boolean;
  textarea: HTMLTextAreaElement | null;
  onClear: () => void;
}

export function useKeyFullTextClear({
  keys,
  isActive,
  textarea,
  onClear,
}: UseKeyFullTextClearParams) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isActive || !textarea) return;
      if (!keys.includes(e.key)) return;

      const allTextSelected =
        textarea.selectionStart === 0 && textarea.selectionEnd === textarea.value.length;

      if (allTextSelected) {
        e.preventDefault();
        onClear();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keys, isActive, textarea, onClear]);
}
