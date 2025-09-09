import DOMPurify from 'dompurify';

const mods = {
  num: {
    apply: (text: string, num?: number | boolean) => {
      if (!num) return text;
      const re = /^(?:\d+(?:\.\d+)*\.\s*)+/;
      let i = 0;
      return text.replace(/(^|\n)([^\n]*)/g, (m, sep, line) => {
        const clean = line.replace(re, '');
        if (!/[a-zA-Zа-яА-ЯёЁ]/.test(clean)) return sep;
        if (clean.trim().length === 0) return sep;
        i += 1;
        const head = num === true ? `${i}. ` : typeof num === 'number' ? `${num}.${i}. ` : '';
        return sep + head + clean;
      });
    },
    revert: (text: string) => {
      if (!/[a-zA-Zа-яА-ЯёЁ]/.test(text)) return text;

      const re = /^(?:\d+(?:\.\d+)*\.\s*)+/;
      return text.replace(/(^|\n)([^\n]*)/g, (m, sep, line) => sep + line.replace(re, ''));
    },
  },
  br: {
    apply: (text: string, opts?: { br?: string }) => {
      const br = opts?.br || '<span class="break"></span>';
      const dup = new RegExp(`(?:${br}){2,}`, 'g');

      return text
        .split('\n')
        .map((line) => (line.trim().length === 0 ? br : line))
        .join('\n')
        .replace(/\n/g, br)
        .replace(dup, br + br);
    },
    revert: (text: string, opts?: { br?: string }) => {
      const br = opts?.br || '<span class="break"></span>';
      const re = new RegExp(br, 'g');
      return text.replace(re, '\n');
    },
  },
  tags: {
    apply: (text: string, opts?: { tagName: string; [key: string]: string }) => {
      const tagName = opts?.tagName || 'div';
      const attrs = Object.entries(opts || {})
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ');

      const items = text
        .split('\n')
        .filter((line) => line.trim().length > 0)
        .map((line) => `<${tagName} ${attrs}>${line}</${tagName}>`)
        .join('');

      return items;
    },
    revert: (text: string, opts?: { tagName: string }) => {
      const tagName = opts?.tagName || 'div';
      return text
        .replace(new RegExp(`<${tagName}[^>]*>(.*?)</${tagName}>`, 'g'), '$1')
        .replace(/\n+/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    },
  },
  // ind: {
  //     apply: (text: string) => text.replace(/(^|\n)[ \t]+/g, '$1'),
  //     revert: (text: string) => text,
  // },
  trim: {
    apply: (text: string) => text.trim(),
    revert: (text: string) => text,
  },
};

const order = ['num', 'br', 'tags', 'trim'] as const;
type ModKey = (typeof order)[number];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type OptFor<M extends { apply: (...args: any[]) => string; revert: (...args: any[]) => string }> =
  | Parameters<M['apply']>[1]
  | Parameters<M['revert']>[1] extends undefined
  ? true | false
  : true | false | NonNullable<Parameters<M['apply']>[1] | Parameters<M['revert']>[1]>;

type MarkupConf = {
  [K in ModKey]?: OptFor<(typeof mods)[K]>;
};

class Markup {
  private static walk(text: string, conf: MarkupConf, revert: boolean): string {
    const src = typeof text === 'string' ? text : String(text ?? '');
    const keys = revert ? [...order].reverse() : order;

    // @ts-ignore
    return keys.reduce((acc, key) => {
      const opt = conf[key];
      if (!opt) return acc;
      // @ts-ignore
      const m = mods[key];
      // @ts-ignore
      return revert ? m.revert(acc, opt) : m.apply(acc, opt);
    }, src);
  }

  static mods = mods;

  static apply(text: string, conf: MarkupConf): string {
    return DOMPurify.sanitize(Markup.walk(text, conf, false));
  }

  static revert(text: string, conf: MarkupConf): string {
    return Markup.walk(text, conf, true);
  }
}

export default Markup;
export type { MarkupConf };
