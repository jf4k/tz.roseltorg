export const cleanHierarchyNumbers = (text: string) => {
  // Случай 1: простые пункты (1. Текст) - точка обязательна
  const simpleRe = /^\d+\.\s+/;
  if (simpleRe.test(text)) {
    return text.replace(simpleRe, '');
  }

  // Случай 2: сложные пункты (1.2 Текст, 1.2. Текст) - точка в конце опциональна
  const complexRe = /^\d+\.\d+(\.\d+)*\.?\s+/;
  return text.replace(complexRe, '');
};

export const splitAndCleanHierarchyNumbers = (text: string): string[] => {
  const norm = text.replace(/\r\n/g, '\n');

  // Разбиваем по пунктам ИЛИ по \n
  const parts = norm.split(/(?:\n(?=\s*\d+(?:\.\d+)*\.\s))|(?:\n)/);

  // Очищаем каждый элемент
  return parts
    .map((line) => cleanHierarchyNumbers(line.trim()))
    .filter((line) => line.trim().length > 0);
};
