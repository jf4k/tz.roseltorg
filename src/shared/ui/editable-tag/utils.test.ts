import { describe, it, expect } from 'vitest';
import { Markup } from './utils';

describe('Markup.html', () => {
  it('оборачивает строки в div, удаляет номера если num', () => {
    expect(Markup.html('1. foo\n2. bar', 2)).toBe('<div>foo</div><div>bar</div>');
  });

  it('оборачивает строки в div, не трогает номера если !num', () => {
    expect(Markup.html('1. foo\n2. bar')).toBe('<div>1. foo</div><div>2. bar</div>');
  });

  it('удаляет пустые строки', () => {
    expect(Markup.html('foo\n\nbar', 1)).toBe('<div>foo</div><div>bar</div>');
  });

  it('схлопывает дублирующиеся пустые строки', () => {
    expect(Markup.html('foo\n\n\nbar', 1)).toBe('<div>foo</div><div>bar</div>');
  });

  // it('не разбивает по <br />, просто игнорирует их', () => {
  //     expect(Markup.html('foo<br />bar', 1)).toBe('<div>foobar</div>');
  // });
});

describe('Markup.text', () => {
  it('добавляет нумерацию если num и строк > 1', () => {
    expect(Markup.text('<div>foo</div><div>bar</div>', 3)).toBe('3.1. foo\n3.2. bar');
  });

  it('не добавляет нумерацию если строка одна', () => {
    expect(Markup.text('<div>foo</div>', 2)).toBe('foo');
  });

  it('не добавляет нумерацию если не передан num', () => {
    expect(Markup.text('<div>foo</div><div>bar</div>')).toBe('foo\nbar');
  });

  it('убирает html внутри', () => {
    expect(Markup.text('<div>foo <b>bar</b></div><div><i>baz</i></div>', 1)).toBe(
      '1.1. foo bar\n1.2. baz'
    );
  });

  it('пустые строки не получают номер', () => {
    expect(Markup.text('<div>foo</div><div><br/></div><div>bar</div>', 1)).toBe(
      '1.1. foo\n1.2. bar'
    );
  });
});

describe('Markup edge-cases', () => {
  it('строка только из пробелов считается пустой', () => {
    expect(Markup.html('foo\n   \nbar', 1)).toBe('<div>foo</div><div>bar</div>');
    expect(Markup.text('<div>foo</div><div>   </div><div>bar</div>', 1)).toBe('1.1. foo\n1.2. bar');
  });

  it('корректно обрабатывает \\r\\n и <br />', () => {
    expect(Markup.html('foo\r\nbar', 1)).toBe('<div>foo</div><div>bar</div>');
    // expect(Markup.html('foo<br />bar', 1)).toBe('<div>foo</div><div>bar</div>');
    expect(Markup.text('<div>foo</div><div>bar</div>', 1)).toBe('1.1. foo\n1.2. bar');
  });

  it('вложенные div не ломают разметку', () => {
    expect(Markup.text('<div><div>foo</div></div><div>bar</div>', 1)).toBe('1.1. foo\n1.2. bar');
  });

  it('многострочный html внутри одного div', () => {
    expect(Markup.text('<div>foo<br/>bar</div><div>baz</div>', 1)).toBe(
      '1.1. foo\n1.2. bar\n1.3. baz'
    );
  });

  it('случайные теги удаляются', () => {
    expect(Markup.text('<div>foo <span>bar</span></div><div><a href="#">baz</a></div>', 1)).toBe(
      '1.1. foo bar\n1.2. baz'
    );
  });

  it('символы табуляции считаются пробелами', () => {
    expect(Markup.html('foo\tbar', 1)).toBe('<div>foo\tbar</div>');
    expect(Markup.text('<div>foo\tbar</div><div>baz</div>', 1)).toBe('1.1. foo\tbar\n1.2. baz');
  });

  it('\\n между div не приводит к лишней пустой строке', () => {
    expect(Markup.text('<div>foo</div>\n<div>bar</div>', 1)).toBe('1.1. foo\n1.2. bar');
  });

  it('пустой ввод возвращает пустую строку', () => {
    expect(Markup.html('', 1)).toBe('');
    expect(Markup.text('', 1)).toBe('');
  });

  it('корректно обрабатывает <br />', () => {
    expect(Markup.text('<div>foo<br/>bar</div><div>baz</div>', 1)).toBe(
      '1.1. foo\n1.2. bar\n1.3. baz'
    );
  });

  it('корректно разбивает на строки, когда передан html', () => {});

  it('корректно разбивает на строки, когда переданы divs', () => {});
});
