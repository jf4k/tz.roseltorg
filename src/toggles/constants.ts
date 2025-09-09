export const TOGGLES = {
  docx_sign: {
    name: 'Добавлять подпись в DOCX',
    desc: '',
    enabled: false,
    hidden: true,
  },
  chapter_delete: {
    name: 'Удалять главу из верхнего меню',
    desc: '',
    enabled: false,
  },
  creation_button: {
    name: 'Отдельная кнопка для создания ТЗ',
    desc: '',
    enabled: true,
  },
  welcome_tips: {
    name: 'Примеры запросов на создание ТЗ',
    desc: '',
    enabled: false,
  },
};

export type Toggle = {
  name: string;
  desc: string;
  enabled: boolean;
  hidden?: boolean;
};
