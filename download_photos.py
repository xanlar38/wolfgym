"""Скачивает все фото в папку images/ и меняет ссылки в script.js на локальные.
Запуск из папки сайта:  python download_photos.py
"""
import pathlib
import re
import urllib.request

script = pathlib.Path("script.js")
code = script.read_text(encoding="utf-8")
pathlib.Path("images").mkdir(exist_ok=True)

for name, path in re.findall(r'^\s+(\w+): CDN \+ "([^"]+)"', code, re.M):
    target = f"images/{name}{pathlib.Path(path).suffix}"
    try:
        request = urllib.request.Request("https://static.tildacdn.ink/" + path,
                                         headers={"User-Agent": "Mozilla/5.0"})
        data = urllib.request.urlopen(request, timeout=30).read()
    except OSError as error:
        print("НЕ скачано:", name, error)
        continue
    pathlib.Path(target).write_bytes(data)
    code = code.replace(f'CDN + "{path}"', f'"{target}"')
    print("Скачано:", target)

script.write_text(code, encoding="utf-8")
