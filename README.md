# Я — студент ВШЭ

[Сайт на GitHub Pages](https://artishokkk.github.io/hse-student-hw3/)

В третьей работе я добавил на главную страницу [карту](https://artishokkk.github.io/hse-student-hw3/#campus) и [чат](https://artishokkk.github.io/hse-student-hw3/#chat).

На [карте московских зданий ВШЭ](https://www.hse.ru/buildinghse/list) я нашёл адреса корпусов. На сайте их можно выбрать из списка или найти по меткам. Для нескольких корпусов по одному адресу я сделал общую метку. Карту собрал на OpenLayers с данными OpenStreetMap, адреса и координаты вынес в `buildings.js`.

Чат отвечает на слова «привет», «учёба», «кампус», «проект» и «спасибо». Для каждой темы есть несколько реплик, одну из них скрипт выбирает случайно. Голосовое можно прослушать перед отправкой или записать заново. Распознавания речи нет.

Сообщения и записи хранятся только в открытой вкладке. Для связи со мной на [второй странице](https://artishokkk.github.io/hse-student-hw3/contact.html) осталась Яндекс Форма.

Разметка лежит в `index.html` и `contact.html`, общие стили — в `style.css`. В `script.js` находится обработчик `window.onload` и код карты. Чат и запись с микрофона я вынес в `chat.js`.

[Первая работа](https://artishokkk.github.io/hse-student-website/) · [Вторая работа](https://artishokkk.github.io/hse-student-css/)
