# Част 2 - склад за сладкарски заведения

Пет XML документа, същата DTD, JavaScript DOM пример и описание на конструирането и валидацията.

## Стартиране

От корена на хранилището:

```bash
cd "warehouse-react-parts/part 2"
npm ci
npm start
```

Отвори адреса, изписан от Vite. Нужен е Node.js 20.19+ от версия 20 или Node.js 22.12+. За build използвай `npm run build`, а за преглед на build-а - `npm run preview`.

Тази папка е самостоятелна: няма файлови зависимости към останалите части или `warehouse-react`. Използва React, JavaScript, Vite и лек CSS.

## Какво да предадеш

Съдържанието на тази папка, без `node_modules` и `dist`. Описанието е в `public/docs/project.md`; попълни името и факултетния номер в него.

## XML материали

Схемата е `public/schema/warehouse.dtd`, а XML файловете са в `public/data/`. За DTD валидация използвай XML редактор с включена валидация. Браузърното показване на XML не замества тази проверка.

DOM кодът е в `src/createWarehouse.js`, а демонстрацията - в `src/components/DomExample.jsx`. Запази изтегления XML в `public/data/`, за да се разреши пътят към DTD.
