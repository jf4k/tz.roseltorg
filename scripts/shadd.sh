#!/bin/bash

if [ $# -eq 0 ]; then
  echo "Usage: $0 <component-name>"
  echo "Example: $0 sidebar"
  exit 1
fi

# Читаем конфигурацию
FILE_PATH=$(jq -r '.aliases.components' components.json 2>/dev/null || echo "@/library/ui")

# Обрабатываем путь
if [[ $FILE_PATH == *"@/"* ]]; then
    FILE_PATH="${FILE_PATH//@\//src/}"
fi

FILE_NAME="$FILE_PATH/$1.vue"

echo "Adding component: $1"
echo "File path: $FILE_NAME"

# Добавляем компонент с отладкой
echo "Running: npx shadcn-vue@latest add $1"
npx shadcn-vue@latest add "$1" --yes

# Проверяем результат
if [ $? -eq 0 ]; then
    echo "✅ Component added successfully"
    
    # Ищем созданный файл
    if [ -f "$FILE_NAME" ]; then
        echo "📁 File found: $FILE_NAME"
    else
        echo "🔍 Searching for created file..."
        find src -name "*$1*.vue" -type f
    fi
else
    echo "❌ Failed to add component"
    exit 1
fi