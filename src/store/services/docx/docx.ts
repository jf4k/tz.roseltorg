import { Content, type IContent } from '@api';
import {
  Document,
  Packer,
  Footer,
  Table,
  TableRow,
  TableCell,
  Paragraph,
  TextRun,
  PageNumber,
  HeadingLevel,
} from 'docx';

export type FTDocx = {
  sign?: boolean;
};

const labels = {
  TITLE: 'Техническое задание',
  OBJECT: 'Описание Объекта',
  OBJECTS: 'Описание Объектов',
  SPECIFICATION: 'Спецификация',
};

const bd = {
  normal: { style: 'single', size: 6, color: '000000' },
  none: { style: 'none', size: 0, color: 'FFFFFF' },
} as const;

const borders = {
  all: {
    top: bd.normal,
    bottom: bd.normal,
    left: bd.normal,
    right: bd.normal,
    insideHorizontal: bd.normal,
    insideVertical: bd.normal,
  },
  none: {
    top: bd.none,
    bottom: bd.none,
    left: bd.none,
    right: bd.none,
    insideHorizontal: bd.none,
    insideVertical: bd.none,
  },
} as const;

export class DocxBuilder {
  private charNumbering = 0;

  // ---------- Utils ----------
  private cell(
    text: any,
    opts?: {
      w?: number;
      mx?: number;
      my?: number;
      bold?: boolean;
      center?: boolean;
      yc?: boolean;
    }
  ) {
    return new TableCell({
      width: opts?.w ? { size: opts.w, type: 'pct' } : undefined,
      margins: {
        top: opts?.my || 80,
        bottom: opts?.my || 80,
        left: opts?.mx || 80,
        right: opts?.mx || 0,
      },
      verticalAlign: opts?.yc ? 'center' : 'top',
      children:
        typeof text === 'string'
          ? [
              new Paragraph({
                alignment: opts?.center ? 'center' : 'left',
                spacing: { before: 0, after: 0 },
                children: [new TextRun({ text, bold: opts?.bold })],
              }),
            ]
          : text,
    });
  }

  private title(text: string, level: keyof typeof HeadingLevel, opts: any = {}) {
    return new Paragraph({ heading: HeadingLevel[level], ...opts, children: [new TextRun(text)] });
  }

  private p(text: string, opts: any = {}) {
    return new Paragraph({ children: [new TextRun({ text, ...opts })] });
  }

  private empty = '—';

  // ---------- Sections ----------
  private Head() {
    return this.title(labels.TITLE.toUpperCase(), 'HEADING_1');
  }

  private Characteristics(content: IContent) {
    const nodes: any[] = [];

    const title = content.characteristics.length > 1 ? labels.OBJECTS : labels.OBJECT;
    const num = this.charNumbering ? this.charNumbering + '. ' : '';

    nodes.push(this.title(`${num}${title.toUpperCase()}`, 'HEADING_2'));

    content.characteristics.forEach((char, i) => {
      const baseChars = Content.characteristic(char);

      baseChars.forEach((item, j) => {
        const pageBreakBefore = i > 0 && j === 0;
        // const title = `${num}${i + 1}.${j + 1}. ${item.label}`;

        if (item.id === 'main_chars') {
          nodes.push(this.title(item.label, 'HEADING_4', { spacing: { after: 250 } }));

          const columns = new TableRow({
            children: [
              this.cell('Наименование', { w: 50, bold: true }),
              this.cell('Значение', { w: 50, bold: true }),
            ],
          });

          const rows = char.main_chars?.map(
            (ch) =>
              new TableRow({
                children: [
                  this.cell(ch.name || this.empty),
                  this.cell(ch.values?.[0] ? String(ch.values[0]) : this.empty),
                ],
              })
          );

          nodes.push(
            new Table({
              rows: [columns, ...(rows || [])],
              width: { size: 100, type: 'pct' },
              borders: borders.all,
            })
          );
          return;
        }

        nodes.push(this.title(item.label, 'HEADING_4', { pageBreakBefore }));

        if (item.value) nodes.push(this.p(item.value));
      });

      const allServices = [
        ...(char.services?.main_services || []),
        ...(char.services?.additional_services || []),
      ];

      if (allServices.length) {
        for (const s of allServices) {
          nodes.push(
            new Paragraph({
              children: [
                new TextRun({ text: `• ${s.name}`, bold: true }),
                new TextRun({ text: s.text ? `: ${s.text}` : '' }),
              ],
              spacing: { before: 140 },
            })
          );
        }
      }
    });

    return nodes;
  }

  private Chapters(content: IContent) {
    const nodes: any[] = [];

    const startIndex = 1 + this.charNumbering;

    content.main_chapters.forEach((ch, index) => {
      const chIndex = index + startIndex;

      nodes.push(this.title(`${chIndex}. ${ch.name}`, 'HEADING_3', { pageBreakBefore: true }));

      if (ch.text) {
        const lines = ch.text.split(/\r?\n/).filter(Boolean);
        lines.forEach((line, idx) => {
          const clean = line.replace(/^\s*\d+(?:\.\d+)*\.\s+/, '');
          nodes.push(this.p(`${chIndex}.${idx + 1}. ${clean}`));
        });
      }
    });

    return nodes;
  }

  private Specification(content: IContent) {
    if (!content.specification.items.length) return [];

    const data = Content.specification(content);

    const header = new TableRow({
      children: data.colunms.map((label) => this.cell(label, { bold: true, center: true })),
    });

    const rows = data.items.map(
      (row) =>
        new TableRow({
          children: row.map((item) => this.cell(item.value || this.empty, { center: true })),
        })
    );

    return [
      this.title(labels.SPECIFICATION, 'HEADING_3'),
      new Table({
        layout: 'fixed',
        rows: [header, ...rows],
        columnWidths: data.sizes,
        width: { size: 100, type: 'pct' },
        borders: borders.all,
      }),
    ];
  }

  private Sign() {
    const date = new Date();
    const day = date.toLocaleString('ru-RU', { day: '2-digit' });
    const month = date.toLocaleString('ru-RU', { month: 'long' });
    const year = date.getFullYear();

    const sign = [
      new Paragraph({
        heading: 'Heading3',
        spacing: { after: 300 },
        children: [new TextRun({ text: 'Утверждено:', bold: true })],
      }),
      new Paragraph({
        spacing: { after: 70 },
        children: [new TextRun('Должность: ')],
      }),

      new Paragraph({
        spacing: { after: 350 },
        border: { bottom: { style: 'single', size: 1, color: '333333' } },
        children: [new TextRun('')],
      }),
      new Paragraph({
        spacing: { after: 70 },
        children: [new TextRun('ФИО / Подпись: ')],
      }),
      new Paragraph({
        spacing: { after: 350 },
        border: { bottom: { style: 'single', size: 1, color: '333333' } },
        children: [new TextRun('')],
      }),
      new Paragraph({
        spacing: { after: 70 },
        children: [new TextRun('Дата: ')],
      }),
      new Paragraph({
        spacing: { after: 350 },
        border: { bottom: { style: 'single', size: 1, color: '333333' } },
        children: [new TextRun(`«${day}» ${month} ${year} г.`)],
      }),
    ];

    return new Table({
      rows: [
        new TableRow({
          children: [this.cell('', { w: 40, mx: 0 }), this.cell(sign, { w: 60, mx: 0 })],
        }),
      ],
      width: { size: 100, type: 'pct' },
      borders: borders.none,
    });
  }

  private Number() {
    const footer = new TableRow({
      children: [
        this.cell(
          [
            new Paragraph({
              heading: 'Heading5',
              children: [new TextRun({ text: labels.TITLE, color: '000000' })],
            }),
          ],
          { w: 50, my: 0 }
        ),
        this.cell(
          [
            new Paragraph({
              heading: 'Heading5',
              alignment: 'right',
              children: [
                new TextRun({
                  children: ['Страница ', PageNumber.CURRENT],
                  color: '000000',
                }),
              ],
            }),
          ],
          { w: 50, my: 0 }
        ),
      ],
    });

    return new Table({
      rows: [footer],
      width: { size: 100, type: 'pct' },
      borders: borders.none,
    });
  }

  async build(content: IContent, ft: FTDocx = {}) {
    const sections = [
      [this.Head(), ...this.Characteristics(content)],
      this.Chapters(content),
      this.Specification(content),
    ].map((children, index) => ({
      properties: {
        page: {
          margin: {
            top: 1150,
            bottom: 1150,
            left: 1150,
            right: 1150,
            header: 600,
            footer: 600,
            gutter: 0,
          },
        },
      },
      children,
      footers: {
        default: new Footer({
          children: index === 2 && ft.sign ? [this.Sign()] : [this.Number()],
        }),
      },
    }));

    const doc = new Document({
      sections,
      styles: {
        default: {
          document: {
            run: { color: '000000', size: 23, font: 'Arial' },
            paragraph: { spacing: { before: 140 } },
          },
          heading1: {
            run: { size: 44 },
            paragraph: { spacing: { after: 280 }, alignment: 'center' },
          },
          heading2: {
            run: { size: 34 },
            paragraph: { spacing: { after: 550 }, alignment: 'center' },
          },
          heading3: {
            run: { size: 31, bold: true },
            paragraph: { spacing: { after: 240 } },
          },
          heading4: {
            run: { size: 31, bold: true },
            paragraph: { spacing: { before: 240, after: 40 } },
          },
          heading5: {
            run: { size: 20 },
          },
          title: { run: { size: 52 } },
        },
      },
    });

    return Packer.toBlob(doc);
  }
}

export default new DocxBuilder();
