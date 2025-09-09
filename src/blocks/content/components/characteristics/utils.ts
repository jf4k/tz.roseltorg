import type { ICharacteristic, IChar } from '@api';
import type { TableRow } from '@ui/table';

const createTableRow = (char: IChar, itemName: string, dopRows: TableRow[]): TableRow => {
  const values = char.values || [];
  return {
    item_name: itemName,
    name: char.name || '',
    value: values[0] || '',
    values: values.map((v) => ({ label: v, value: v })),
    options:
      dopRows
        ?.filter((row) => row.name && row.name.trim())
        .map((row) => ({ label: row.name!, value: row.name! })) || [],
  };
};

// Создание IChar из TableRow
const createChar = (row: TableRow): IChar => {
  const char: IChar = {
    name: row.name || '',
    values: [],
  };

  // Собираем все уникальные значения из values
  const all = (row.values || []).map((v) => v.value);
  const unique = [...new Set(all.filter(Boolean))];

  // Добавляем основное значение
  if (row.value && !unique.includes(row.value)) {
    unique.unshift(row.value);
  }

  // Обрабатываем select_value
  if (row.select_value) {
    char.selected_value = row.select_value;
    // Перемещаем выбранное значение в начало
    const filtered = unique.filter((v) => v !== row.select_value);
    char.values = [row.select_value, ...filtered];
  } else {
    char.values = unique;
  }

  return char;
};

export const mapCharacteristicsToRows = (characteristic: ICharacteristic) => {
  const mainRows: TableRow[] = [];
  const dopRows: TableRow[] = [];
  const itemName = characteristic.item_name || '';

  // Сначала создаем dopRows
  if (characteristic.dop_chars) {
    characteristic.dop_chars.forEach((char) => {
      const values = char.values || [];
      if (char.name && char.name.trim()) {
        dopRows.push({
          item_name: itemName,
          name: char.name,
          value: values[0] || '',
          values: values.map((v) => ({ label: v, value: v })),
        });
      }
    });
  }

  // Затем создаем mainRows с опциями из dopRows
  if (characteristic.main_chars) {
    characteristic.main_chars.forEach((char) => {
      mainRows.push(createTableRow(char, itemName, dopRows));
    });
  }

  return { mainRows, dopRows };
};

export const mapRowsToCharacteristics = (
  mainRows: TableRow[],
  dopRows: TableRow[],
  originalCharacteristic: ICharacteristic
): ICharacteristic => {
  const main_chars = mainRows.map(createChar);
  const dop_chars = dopRows.map(createChar);

  return {
    ...originalCharacteristic,
    main_chars,
    dop_chars,
  };
};
