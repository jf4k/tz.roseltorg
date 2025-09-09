import * as jsdiff from 'diff';
import { splitAndCleanHierarchyNumbers } from '../utils/text/text';

type Chunk = { value: string; added?: boolean; removed?: boolean };

const classMap: Record<string, string> = {
  added: 'diff-insert',
  removed: 'diff-delete',
  equal: 'diff-equal',
};

type Item = {
  type: 'added' | 'removed' | 'equal';
  text: string;
  replace?: number;
  replaceText?: string;
};

export class Diff {
  analyze(oldText: string, newText: string): Chunk[] {
    return jsdiff.diffLines(oldText, newText, {
      ignoreWhitespace: false, // сохраняем пробелы
      ignoreNewlineAtEof: true, // игнорируем \n в конце файла
      newlineIsToken: true, // не делаем \n отдельным токеном
    });
  }

  group(chunks: Chunk[]): Item[] {
    // 1) Разворачиваем любые чанки на пункты/строки
    const flat: Chunk[] = [];
    for (let k = 0; k < chunks.length; k++) {
      const ch = chunks[k];
      const val = ch.value;

      splitAndCleanHierarchyNumbers(val).forEach((v) =>
        flat.push({ value: v, added: ch.added, removed: ch.removed })
      );
    }

    // 2) Формируем вывод: спариваем added с последним непарным removed
    const out: Item[] = [];

    let replace = 0;
    const stack: number[] = [];

    for (let i = 0; i < flat.length; i++) {
      const cur = flat[i];
      if (cur.removed) {
        out.push({ type: 'removed', text: cur.value });
        stack.push(out.length - 1);
        continue;
      }

      if (cur.added) {
        if (stack.length > 0) {
          const idx = stack.pop()!;
          replace++;
          out[idx].replace = replace;
          out[idx].replaceText = cur.value; // Добавляем текст для removed
          out.push({ type: 'added', text: cur.value, replace, replaceText: out[idx].text }); // Добавляем текст для added
        } else {
          out.push({ type: 'added', text: cur.value });
        }
        continue;
      }
      out.push({ type: 'equal', text: cur.value });
    }

    return out;
  }

  wrap(
    type: 'added' | 'removed' | 'equal',
    text: string,
    id: number,
    replaceId?: number,
    replaceText?: string
  ) {
    const attrs: string[] = [];
    if (classMap[type]) attrs.push(...[`data-diff-id="${id}"`, `class="${classMap[type]}"`]);
    if (typeof replaceId === 'number') {
      attrs.push(`data-replace="${replaceId}"`);
      if (replaceText) {
        attrs.push(`data-replace-text="${replaceText}"`);
      }
    }

    return `<div ${attrs.join(' ')}>${text}</div>`;
  }

  diff(oldText: string, newText: string, containerId?: string) {
    const list = this.analyze(oldText, newText);
    const grouped = this.group(list);

    let html = '';

    for (let i = 0; i < grouped.length; i++) {
      const { type, text, replace, replaceText } = grouped[i];

      html += this.wrap(type, text, i, replace, replaceText);
    }

    if (containerId) {
      const exist =
        typeof document !== 'undefined'
          ? document.querySelector(`[data-diff-container="${containerId}"]`)
          : null;
      if (exist) return html;
      return `<div data-diff-container="${containerId}">${html}</div>`;
    }

    return html;
  }

  toggle = (container: HTMLDivElement | null) => {
    const root = container || document.body;

    return (target: Element) => {
      const el = target.closest('[data-diff-id]');

      if (!el) return;

      const attr = el.hasAttribute('data-replace') ? 'data-replace' : 'data-diff-id';
      const val = el.getAttribute(attr);

      if (!val) return;

      const reverted = el.classList.contains('reverted');

      const items = root.querySelectorAll('[data-diff-id]');

      items.forEach((item) => {
        if (item.getAttribute(attr) !== val) return;
        if (!reverted) item.classList.add('reverted');
        else item.classList.remove('reverted');
      });
    };
  };

  text = (container: HTMLDivElement | null): string => {
    if (!container) return '';

    const clone = container.cloneNode(true) as Element;

    const walk = (node: Node, join = '\n'): string => {
      if (node.nodeType === Node.TEXT_NODE) return node.nodeValue ?? '';

      if (!(node instanceof Element)) return '';

      const isInsert = node.classList.contains('diff-insert');
      const isDelete = node.classList.contains('diff-delete');
      const isReverted = node.classList.contains('reverted');

      // Убираем неактуальные diff-элементы
      if (isInsert && isReverted) return '';
      if (isDelete && !isReverted) return '';

      // Собираем всех детей, фильтруем по правилам, мапим через textContent, соединяем через join
      return Array.from(node.childNodes)
        .map((child) => walk(child))
        .filter((text) => text.length > 0)
        .join(join);
    };

    return walk(clone);
  };
}

export default new Diff();
