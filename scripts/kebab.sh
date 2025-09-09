#!/bin/bash

# Функция конвертации PascalCase в kebab-case
pascal_to_kebab() {
    local input="$1"
    # Используем sed для правильной конвертации
    echo "$input" | sed 's/\([A-Z]\)/-\L\1/g' | sed 's/^-//'
}

# Переименовываем ТОЛЬКО файлы в src
find src -name "*[A-Z]*" -type f | sort -r | while read item; do
    dir=$(dirname "$item")
    name=$(basename "$item")
    new_name=$(pascal_to_kebab "$name")
    
    if [ "$name" != "$new_name" ]; then
        mv "$item" "$dir/$new_name"
        echo "✅ Renamed file: $item → $dir/$new_name"
        
        # Ищем index файлы в текущей папке и обновляем импорты
        if [ -f "$dir/index.ts" ] || [ -f "$dir/index.js" ]; then
            index_file="$dir/index.ts"
            [ -f "$dir/index.js" ] && index_file="$dir/index.js"
            
            # Обновляем импорты в index файле
            sed -i "s/from '\.\/$name/from '.\/$new_name/g" "$index_file"
            sed -i "s/export.*from '\.\/$name/export.*from '.\/$new_name/g" "$index_file"
            echo " Updated imports in $index_file"
        fi
    fi
done

echo "🎉 Done! All files renamed!"