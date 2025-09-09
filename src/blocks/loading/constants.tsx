import type { Step } from './types';

const random = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;

export const steps: Step[] = [
  {
    id: 1,
    name: 'Анализ запроса',
    description: 'Обработка и понимание требований',
    duration: random(8000, 9000),
    subSteps: [
      { text: 'Анализ контекста и требований', duration: 0.4 },
      { text: 'Определение структуры документа', duration: 0.6 },
    ],
  },
  {
    id: 2,
    name: 'Генерация контента',
    description: 'Создание основного содержания',
    duration: random(10000, 12000),
    subSteps: [
      { text: 'Генерация основных разделов', duration: 0.4 },
      { text: 'Создание детального контента', duration: 0.4 },
      { text: 'Проверка логической связности', duration: 0.2 },
    ],
  },
  {
    id: 3,
    name: 'Форматирование',
    description: 'Оформление и структурирование документа',
    duration: random(6000, 8000),
    subSteps: [
      { text: 'Структурирование контента', duration: 0.4 },
      { text: 'Оптимизация читаемости', duration: 0.3 },
      { text: 'Применение стилей оформления', duration: 0.2 },
    ],
  },
  {
    id: 4,
    name: 'Завершение',
    description: 'Финальная проверка и подготовка',
    duration: random(6000, 10000),
    subSteps: [
      { text: 'Финальная проверка качества', duration: 0.9 },
      { text: 'Подготовка к выдаче результата', duration: 0.1 },
    ],
  },
];
