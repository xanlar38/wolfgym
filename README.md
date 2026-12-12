# Wolf Gym

Сайт фитнес-клуба Wolf Gym (Баку): HTML, CSS, JavaScript. Языки: RU / AZ / EN.

## Как опубликовать на GitHub Pages
1. Создайте на github.com новый репозиторий (Public), например `wolfgym`.
2. Add file → Upload files: перетащите все файлы из этой папки и нажмите Commit changes.
3. Settings → Pages → Source: "Deploy from a branch", ветка `main`, папка `/ (root)` → Save.
4. Через несколько минут сайт откроется по адресу `https://ВАШ_ЛОГИН.github.io/wolfgym/`.

## Что изменить
- Тренеры, цены, тексты, номер WhatsApp: `script.js`.
  Телефон и адрес в разделе контактов: `index.html`.
- Цвета: начало файла `style.css`.

## Фото
Сейчас фото загружаются с серверов Tilda и пропадут, если тот сайт удалить.
Чтобы хранить их у себя, выполните `python download_photos.py`
и загрузите на GitHub папку `images` вместе с обновлённым `script.js`.
