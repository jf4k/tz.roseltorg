import { describe, it, expect } from 'vitest';
import { cleanHierarchyNumbers, splitAndCleanHierarchyNumbers } from './text';

describe('cleanHierarchyNumbers', () => {
  it('удаляет простые пункты', () => {
    expect(cleanHierarchyNumbers('1. Текст')).toBe('Текст');
    expect(cleanHierarchyNumbers('2. Другой текст')).toBe('Другой текст');
    expect(cleanHierarchyNumbers('10. Большой номер')).toBe('Большой номер');
  });

  it('удаляет подпункты', () => {
    expect(cleanHierarchyNumbers('1.1. Подпункт')).toBe('Подпункт');
    expect(cleanHierarchyNumbers('2.3. Еще подпункт')).toBe('Еще подпункт');
    expect(cleanHierarchyNumbers('1.2.3. Глубокий подпункт')).toBe('Глубокий подпункт');
  });

  it('не удаляет обычные цифры без точек', () => {
    expect(cleanHierarchyNumbers('2024 год')).toBe('2024 год');
    expect(cleanHierarchyNumbers('31.01.11.110')).toBe('31.01.11.110');
    expect(cleanHierarchyNumbers('1.12.')).toBe('1.12.');
    expect(cleanHierarchyNumbers('123 текст')).toBe('123 текст');
    expect(cleanHierarchyNumbers('42 ответ')).toBe('42 ответ');
  });

  it('не удаляет цифры в середине текста', () => {
    expect(cleanHierarchyNumbers('Текст с 123 цифрами')).toBe('Текст с 123 цифрами');
    expect(cleanHierarchyNumbers('Год 2024 наступил')).toBe('Год 2024 наступил');
  });

  it('лишние точки идущие подряд', () => {
    expect(cleanHierarchyNumbers('1.. Текст')).toBe('1.. Текст');
    expect(cleanHierarchyNumbers('1.2..3. Текст')).toBe('1.2..3. Текст');
  });

  it('валидирует n-значные номера', () => {
    expect(cleanHierarchyNumbers('1.12 Текст')).toBe('Текст');
    expect(cleanHierarchyNumbers('1.12.1 Текст')).toBe('Текст');
    expect(cleanHierarchyNumbers('1.100.1000.12 Текст')).toBe('Текст');
  });

  it('не удаляет цифры с точками в середине', () => {
    expect(cleanHierarchyNumbers('Версия 1.2.3 доступна')).toBe('Версия 1.2.3 доступна');
    expect(cleanHierarchyNumbers('IP 192.168.1.1')).toBe('IP 192.168.1.1');
  });

  it('работает с пустыми строками', () => {
    expect(cleanHierarchyNumbers('')).toBe('');
  });

  it('работает с пробелами после точки', () => {
    expect(cleanHierarchyNumbers('1.   Много пробелов')).toBe('Много пробелов');
    expect(cleanHierarchyNumbers('2.3.  Два пробела')).toBe('Два пробела');
  });

  it('не удаляет текст без пунктов', () => {
    expect(cleanHierarchyNumbers('Обычный текст')).toBe('Обычный текст');
    expect(cleanHierarchyNumbers('Текст с запятой, но без точки')).toBe(
      'Текст с запятой, но без точки'
    );
  });
});

describe('splitAndCleanHierarchyNumbers', () => {
  it('разбивает и очищает текст с пунктами', () => {
    const text = `1. Первый пункт
2. Второй пункт
Обычный текст`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual([
      'Первый пункт',
      'Второй пункт',
      'Обычный текст',
    ]);
  });

  it('разбивает и очищает текст без пунктов', () => {
    const text = `Обычный текст
Еще текст
Третий текст`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual([
      'Обычный текст',
      'Еще текст',
      'Третий текст',
    ]);
  });

  it('обрабатывает смешанный текст с пустыми строками', () => {
    const text = `1. Пункт
Обычный текст

2. Другой пункт`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual(['Пункт', 'Обычный текст', 'Другой пункт']);
  });

  it('обрабатывает сложные пункты', () => {
    const text = `1.1. Подпункт
1.2. Еще подпункт
Обычный текст
2.1.1. Глубокий подпункт`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual([
      'Подпункт',
      'Еще подпункт',
      'Обычный текст',
      'Глубокий подпункт',
    ]);
  });

  it('обрабатывает пункты без точек в конце', () => {
    const text = `1.12 Текст
1.12.1 Текст
1.100.1000.12 Текст`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual(['Текст', 'Текст', 'Текст']);
  });

  it('обрабатывает пустые строки и пробелы', () => {
    const text = `1.   Пункт с пробелами

2. Другой пункт

Обычный текст`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual([
      'Пункт с пробелами',
      'Другой пункт',
      'Обычный текст',
    ]);
  });

  it('обрабатывает пустой текст', () => {
    expect(splitAndCleanHierarchyNumbers('')).toEqual([]);
  });

  it('обрабатывает текст только с пустыми строками', () => {
    const text = `


`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual([]);
  });

  it('обрабатывает текст с Windows переносами строк', () => {
    const text = `1. Пункт\r\n2. Другой пункт\r\nОбычный текст`;

    expect(splitAndCleanHierarchyNumbers(text)).toEqual(['Пункт', 'Другой пункт', 'Обычный текст']);
  });
});
