import { useEffect } from 'react';

type HotkeyConfig = {
  key: string;
  handler: (e: KeyboardEvent) => void;
};

export const useHotkeys = (
  hotkeys: HotkeyConfig[],
  when: boolean = true,
  useKeyup: boolean = false
) => {
  useEffect(() => {
    if (!when) return;

    const eventType = useKeyup ? 'keyup' : 'keydown';

    const handleEvent = (e: KeyboardEvent) => {
      for (const { key, handler } of hotkeys) {
        const normalizedKey = key.toLowerCase().replace(/\s+/g, '');
        const parts = normalizedKey.split('+').map((part) => part.trim());

        // Определяем требуемые модификаторы и основную клавишу
        const requiredModifiers = {
          ctrl: parts.includes('ctrl'),
          alt: parts.includes('alt'),
          shift: parts.includes('shift'),
          meta: parts.includes('meta'), // cmd на Mac
        };

        // Основная клавиша — последняя часть после модификаторов
        const mainKeyPart = parts.find((part) => !['ctrl', 'alt', 'shift', 'meta'].includes(part));

        if (!mainKeyPart) continue;

        // Преобразуем логическое имя клавиши в code (например, 'z' → 'KeyZ', 'escape' → 'Escape')
        const expectedCode = getKeyCode(mainKeyPart);

        // Проверяем соответствие модификаторов
        const modifiersMatch =
          (e.ctrlKey === requiredModifiers.ctrl || e.metaKey === requiredModifiers.ctrl) &&
          e.altKey === requiredModifiers.alt &&
          e.shiftKey === requiredModifiers.shift &&
          e.metaKey === requiredModifiers.meta;

        // Проверяем основную клавишу по code
        if (modifiersMatch && e.code === expectedCode) {
          console.log('!!!');
          e.preventDefault(); // Предотвращаем стандартное поведение
          // e.stopPropagation(); // Останавливаем всплытие
          handler(e);
        }
      }
    };

    window.addEventListener(eventType, handleEvent);

    return () => {
      window.removeEventListener(eventType, handleEvent);
    };
  }, [hotkeys, when, useKeyup]);
};

export default useHotkeys;

// Вспомогательная функция: преобразует логическое имя клавиши в KeyboardEvent.code
function getKeyCode(key: string): string {
  const keyMap: Record<string, string> = {
    // Буквы
    a: 'KeyA',
    b: 'KeyB',
    c: 'KeyC',
    d: 'KeyD',
    e: 'KeyE',
    f: 'KeyF',
    g: 'KeyG',
    h: 'KeyH',
    i: 'KeyI',
    j: 'KeyJ',
    k: 'KeyK',
    l: 'KeyL',
    m: 'KeyM',
    n: 'KeyN',
    o: 'KeyO',
    p: 'KeyP',
    q: 'KeyQ',
    r: 'KeyR',
    s: 'KeyS',
    t: 'KeyT',
    u: 'KeyU',
    v: 'KeyV',
    w: 'KeyW',
    x: 'KeyX',
    y: 'KeyY',
    z: 'KeyZ',

    // Цифры верхнего ряда
    '0': 'Digit0',
    '1': 'Digit1',
    '2': 'Digit2',
    '3': 'Digit3',
    '4': 'Digit4',
    '5': 'Digit5',
    '6': 'Digit6',
    '7': 'Digit7',
    '8': 'Digit8',
    '9': 'Digit9',

    // Специальные клавиши
    escape: 'Escape',
    enter: 'Enter',
    space: 'Space',
    tab: 'Tab',
    backspace: 'Backspace',
    delete: 'Delete',
    insert: 'Insert',
    home: 'Home',
    end: 'End',
    pageup: 'PageUp',
    pagedown: 'PageDown',
    arrowup: 'ArrowUp',
    arrowdown: 'ArrowDown',
    arrowleft: 'ArrowLeft',
    arrowright: 'ArrowRight',

    // F-клавиши
    f1: 'F1',
    f2: 'F2',
    f3: 'F3',
    f4: 'F4',
    f5: 'F5',
    f6: 'F6',
    f7: 'F7',
    f8: 'F8',
    f9: 'F9',
    f10: 'F10',
    f11: 'F11',
    f12: 'F12',

    // Другие
    plus: 'Equal', // На большинстве клавиатур '+' на одной клавише с '='
    minus: 'Minus',
    equal: 'Equal',
    bracketleft: 'BracketLeft',
    bracketright: 'BracketRight',
    backslash: 'Backslash',
    semicolon: 'Semicolon',
    quote: 'Quote',
    comma: 'Comma',
    period: 'Period',
    slash: 'Slash',
    backquote: 'Backquote',
  };

  // Если не нашли — возвращаем как есть (на случай кастомных кодов)
  return keyMap[key.toLowerCase()] || key;
}
