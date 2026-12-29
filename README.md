# Pindie

Каталог инди-игр на Unity: игры можно запускать прямо на сайте и голосовать за понравившиеся. Учебный проект Яндекс Практикума.

![Раздел «Популярные»](docs/screenshot.jpg)

## Возможности

- Подборки игр по категориям: новинки, популярные, шутеры, раннеры, пиксельные, TDS
- Страница игры со встроенной игрой
- Авторизация по JWT и голосование
- Слайдер игр на главной

## Технологии

Next.js 14, React 18, Zustand, Swiper, CSS Modules.
Бэкенд — [Pindie-Server](https://github.com/merkiq/Pindie-Server) (Express + MongoDB).

## Запуск

1. Запустите [Pindie-Server](https://github.com/merkiq/Pindie-Server) на порту 3001.
2. Затем:

```bash
npm install
npm run dev
```

Откройте http://localhost:3000. Другой адрес API задаётся переменной `NEXT_PUBLIC_API_URL`.
