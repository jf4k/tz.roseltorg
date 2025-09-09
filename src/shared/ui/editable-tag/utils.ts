import { cleanHierarchyNumbers } from '@utils';

class Markup {
  static html(text: string, num?: number): string {
    // Заменяем все HTML теги на \n
    const textWithNewlines = text.replace(/<[^>]+>/g, '\n');
    const cleanText = textWithNewlines.replace(/\n{2,}/g, '\n').trim();

    const lines = cleanText.split('\n').map((line) => {
      const clean = line.trim();
      return num ? cleanHierarchyNumbers(clean) : clean;
    });

    return lines.map((line) => (line.length === 0 ? '' : `<div>${line}</div>`)).join('');
  }

  // static html(text: string, num?: number): string {
  //     const norm = text
  //         .replace(/\r\n/g, '\n')
  //         .replace(/\n{2,}/g, '\n')
  //         .trim();

  //     const strip = (s: string) => {
  //         if (!num) return s;
  //         // убираем нумерацию, оставляя ведущие теги (например, diff-спаны)
  //         return s.replace(/^((?:<[^>]+>)*)\s*\d+(?:\.\d+)*\.\s+/, '$1');
  //     };

  //     // одна и та же логика для plain и HTML: линию -> <div>линия</div>
  //     const lines = norm.split('\n').map(line => `<div>${strip(line)}</div>`);
  //     return lines.join('');
  // }

  static text(html: string, num?: number, singleNum?: boolean): string {
    const text = html
      .replace(/<div>(.*?)<\/div>/gis, '\n$1')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/?[^>]+>/g, '')
      .replace(/\n{2,}/g, '\n')
      .replace(/^\n/, '')
      .trim();

    // Удаляем все пустые строки
    const lines = text.split('\n').filter((line) => line.trim().length > 0);

    if (!num || lines.length <= 1) {
      return lines.join('\n');
    }

    // Формируем нумерацию в формате num.index. - ${(num && num + '.') || ''}
    return lines
      .map((line, idx) => {
        const numStr = (!singleNum && num + '.') || '';
        return `${numStr}${idx + 1}. ${line.trim()}`;
      })
      .join('\n');
  }
}

export { Markup };
